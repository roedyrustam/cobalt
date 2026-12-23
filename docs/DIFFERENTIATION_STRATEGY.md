# Strategi Diferensiasi Cobalt (2026+)

> Mengapa **tidak boleh** bersaing sebagai "kumpulan prompt statis", dan bagaimana memposisikan `cobalt` sebagai **lapisan kontrol deterministik lintas-IDE** yang tidak tergantikan oleh fitur native Cursor, Antigravity, atau Claude Code.

---

## Realitas Pasar: Apa yang Sudah Dikomoditisasi IDE Native?

Fitur berikut sudah/akan tersedia langsung di Cursor, Antigravity, dan Claude Code:
- Rule file lokal (`.cursor/rules/*.mdc`, `CLAUDE.md`, `AGENTS.md`).
- Subagent bawaan, task orchestration dasar, dan auto-discovery MCP.
- Memory percakapan per sesi dan prompt bawaan framework populer.

**Kesimpulan:** Sekadar menambah jumlah file `SKILL.md` generik tidak lagi menjadi parit pertahanan (*moat*) yang kuat.

---

## 4 Parit Pertahanan (*Irreplaceable Moats*)

| Moat | Masalah yang Tidak Diselesaikan IDE Native | Aset Nyata di `cobalt` |
| :--- | :--- | :--- |
| **1. Cross-IDE Policy Parity (Zero Vendor Lock-In)** | Tim hybrid memakai Cursor, Claude Code, Antigravity, Codex, Kiro, dan OpenCode bersamaan. Rule cepat pecah dan *drift*. | `scripts/lib/policy-compiler.mjs` + `cobalt bridge policy [compile\|check]` mengompilasi `.cobaltrc.json` & `.cobalt/local-rules.json` ke semua IDE dengan **SHA-256 policy hash** dan blok aman pada `AGENTS.md`. |
| **2. Deterministic Enforcement Gate (Bukan Saran Prompt)** | Prompt hanya *meminta* LLM disiplin; CI/CD tetap bisa menerima *AI slop* atau bug keamanan. | `cobalt guard` (AST + Anti-Slop + local rules) + output **SARIF v2.1.0** + `cobalt fix` diff aman + GitHub Action PR gate. |
| **3. Compounding Team Memory → Executable Rules** | Saat bug terjadi ulang di IDE berbeda, pelajaran hanya terkubur di chat history. | `cobalt guard:promote` mengubah perbaikan bug berulang menjadi rule deklaratif di `.cobalt/local-rules.json`, lalu dikompilasi ke semua IDE lewat Policy Compiler. |
| **4. Vertical & Regional Compliance Depth** | IDE global jarang fokus pada regulasi & ekosistem pembayaran lokal/spesifik. | Skill + verifier khusus **DOKU Checkout / SNAP BI HMAC-SHA512**, **UU PDP No. 27/2022**, **Double-Entry Ledger**, **Supabase RLS**, dan **Multi-Tenant SaaS**. |

---

## Matriks Posisi Kompetitif

| Dimensi | Fitur Native IDE (Cursor / Claude / Antigravity) | Cobalt (Positioning Baru) |
| :--- | :--- | :--- |
| Sifat aturan | Saran berbasis teks (*probabilistic*) | Kontrak + verifier (*deterministic*) |
| Lingkup | Terikat 1 vendor/IDE | Netral vendor (Cursor, Claude, Codex, Antigravity, Kiro, OpenCode) |
| Tempat eksekusi | Di dalam sesi chat IDE | Chat IDE **+** Pre-commit **+** GitHub Actions CI (SARIF) |
| Siklus belajar tim | Hilang saat ganti sesi/IDE | Bug → `.cobalt/local-rules.json` → terkompilasi ke semua IDE |
| Bukti kepatuhan | Tidak terukur | Hash paritas kebijakan (`policyHash`), laporan SARIF, benchmark A/B |

---

## Prioritas Pengembangan Berikutnya

1. **Perkuat Loop `Bug → Rule → Parity → CI Gate` (Sudah diaktifkan sekarang)**:
   - Jalankan `cobalt bridge policy compile` saat setup repo agar semua IDE punya hash kebijakan yang sama.
   - Jalankan `cobalt bridge policy check` di CI untuk memblokir PR saat policy drift antar IDE.
2. **Kurangi Noise, Fokus pada Presisi (Kualitas > Kuantitas Skill)**:
   - Utamakan 10–18 *active working set* di `.cobaltrc.json` alih-alih memuat semua 160 skill.
   - Prioritaskan skill yang memiliki **verifier eksekutabel** & kasus uji negatif (bukan prosa panjang).
3. **Jadikan Regulasi & FinTech Asia Tenggara sebagai Produk Unggulan**:
   - Tambahkan verifier konkret untuk `SNAP BI` signature/timestamp, `UU PDP` data-deletion endpoint check, dan `double-entry` balance invariant.
4. **Distribusi sebagai Standar Governance Tim**:
   - Posisikan README & CLI utama sebagai *"ESLint + Terraform for AI IDE Policies"*: mudah dipasang di CI 30 detik, zero dependency, dan aman (tanpa lifecycle hooks / telemetry default mati).
