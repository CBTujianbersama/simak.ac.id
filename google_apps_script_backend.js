/**
 * SIMAK & CBT Terintegrasi - Google Apps Script Backend (Code.gs)
 * Kompatibel penuh dengan push/pull JSON dari index.html (anti-CORS)
 */

const SHEET_STATE = "DATA_SISTEM"; // Snapshot JSON utuh untuk sinkronisasi cepat
const SHEET_LOG = "LOG_SINKRON";   // Riwayat sinkronisasi

function doGet(e) {
  try {
    const action = (e && e.parameter && e.parameter.action) ? e.parameter.action : "pull";
    if (action === "ping") {
      return jsonResponse({ status: "ok", message: "Koneksi Apps Script aktif", time: new Date().toISOString() });
    }
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = getOrCreateSheet(ss, SHEET_STATE, ["key", "json_data", "updated_at"]);
    const raw = sheet.getRange("B2").getValue();

    if (!raw) {
      return jsonResponse({ status: "empty", message: "Belum ada data tersimpan di Spreadsheet.", data: null });
    }

    return jsonResponse({
      status: "ok",
      updated_at: sheet.getRange("C2").getValue(),
      data: JSON.parse(raw)
    });
  } catch (err) {
    return jsonResponse({ status: "error", message: err.toString() });
  }
}

function doPost(e) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let payload = {};

    // Menggunakan text/plain agar terhindar dari CORS preflight OPTIONS
    if (e && e.postData && e.postData.contents) {
      payload = JSON.parse(e.postData.contents);
    }

    const action = payload.action || "push";
    const sheet = getOrCreateSheet(ss, SHEET_STATE, ["key", "json_data", "updated_at"]);
    const logSheet = getOrCreateSheet(ss, SHEET_LOG, ["waktu", "aksi", "pengguna", "keterangan"]);
    const now = new Date();

    if (action === "push" && payload.data) {
      // Catatan: Foto absensi (base64) di-strip hanya dari snapshot JSON jika terlalu besar (batas sel Sheets 50.000 karakter)
      const dataCopy = JSON.parse(JSON.stringify(payload.data));
      let jsonStr = JSON.stringify(dataCopy);
      if (jsonStr.length > 48000 && Array.isArray(dataCopy.attendance)) {
        dataCopy.attendance = dataCopy.attendance.map(a => ({ ...a, photoDataUrl: a.photoDataUrl ? "[FOTO_TERSINGKAT]" : "" }));
        jsonStr = JSON.stringify(dataCopy);
      }

      // 1. Simpan snapshot JSON penuh
      sheet.getRange("A2:C2").setValues([["GLOBAL_STATE", jsonStr, now.toISOString()]]);

      // 2. Pecah otomatis ke sheet-sheet terpisah agar mudah dibaca di Spreadsheet
      syncArrayToSheet(ss, "USERS", payload.data.users || [], ["id", "username", "name", "role", "kelas", "parentPhone", "sppStatus", "sppMonth"]);
      syncArrayToSheet(ss, "JADWAL_PELAJARAN", payload.data.schedules || [], ["id", "day", "time", "kelas", "room", "subject", "teacher"]);
      syncArrayToSheet(ss, "ABSENSI", (payload.data.attendance || []).map(a => ({ ...a, photoDataUrl: a.photoDataUrl ? "Ada Foto" : "-" })), ["id", "date", "time", "name", "kelas", "status", "photoDataUrl"]);
      syncArrayToSheet(ss, "NILAI_AKADEMIK", payload.data.grades || [], ["id", "studentName", "kelas", "subject", "type", "score", "note", "date"]);
      syncArrayToSheet(ss, "NILAI_CBT", payload.data.cbtResults || [], ["id", "subject", "name", "kelas", "scoreAuto", "violations", "submittedAt"]);
      syncArrayToSheet(ss, "LOG_PELANGGARAN", payload.data.violations || [], ["id", "timestamp", "name", "kelas", "reason"]);
      syncArrayToSheet(ss, "BERITA", payload.data.news || [], ["id", "date", "category", "title", "author"]);

      // 3. Catat log sinkronisasi
      logSheet.appendRow([now.toLocaleString("id-ID"), "PUSH", payload.by || "Admin", "Sinkronisasi data berhasil"]);

      return jsonResponse({
        status: "ok",
        message: "Data berhasil disimpan ke Google Sheets",
        updated_at: now.toISOString()
      });
    }

    if (action === "pull") {
      const raw = sheet.getRange("B2").getValue();
      return jsonResponse({
        status: "ok",
        updated_at: sheet.getRange("C2").getValue(),
        data: raw ? JSON.parse(raw) : null
      });
    }

    return jsonResponse({ status: "error", message: "Aksi tidak dikenali: " + action });
  } catch (err) {
    return jsonResponse({ status: "error", message: err.toString() });
  }
}

/** Helper: buat sheet jika belum ada */
function getOrCreateSheet(ss, name, headers) {
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    if (headers && headers.length) {
      sh.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight("bold");
      sh.setFrozenRows(1);
    }
  }
  return sh;
}

/** Helper: tulis ulang array objek ke sheet tertentu */
function syncArrayToSheet(ss, sheetName, rows, columns) {
  if (!Array.isArray(rows) || rows.length === 0) return;
  const sh = getOrCreateSheet(ss, sheetName, columns);
  sh.clearContents();
  sh.getRange(1, 1, 1, columns.length).setValues([columns]).setFontWeight("bold");
  const values = rows.map(item => columns.map(col => {
    const val = item && item[col] !== undefined && item[col] !== null ? item[col] : "";
    return typeof val === "object" ? JSON.stringify(val) : val;
  }));
  sh.getRange(2, 1, values.length, columns.length).setValues(values);
}

/** Helper: respons JSON standar */
function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}