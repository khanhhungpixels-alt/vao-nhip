# Nguồn tiếng trống thu âm

- Thư viện: VCSL – Versilian Community Sample Library, tác giả Sam Gossner (Versilian Studios)
- Repo: https://github.com/sgossner/VCSL, commit c1ea7bcc3c7309650ab0da9d15c9cd1fbc4a4c7e (master, 14/01/2026)
- Giấy phép: CC0 1.0 Universal (bản sao ở `LICENSE-VCSL.txt`). Dùng thương mại được, không bắt buộc ghi công.
- Các thư mục gốc dùng: Membranophones/Struck Membranophones/{Bass Drum 2, Snare Drum Modern 1–3, Tom 1/Stick, Tom 2/Stick, Conga, Bongos}; Idiophones/Struck Idiophones/{Hi-Hat Cymbal, Clash Cymbals 1, Claves, Cowbells, Guiro, Tambourine 1, Cajon, Shaker Small}. Lịch sử commit: do Sam Gossner thêm (7587cfa, 811977d, 23/03/2018); Cajon và Shaker Small chỉ được người góp peastman đổi tên file (3ee47ff), không thêm bản thu.
- Bộ Mộc (`unplugged/`): cajon (hit3 = bass → kick, hit1 = slap → snare/cắc, hit2 = tone → tom), shaker nhỏ → hi-hat, Tambourine 1 lắc → crash. Maracas mọi bộ (`common/`): shaker nhỏ.
- Kiểu Bolero Cajon: các file `Cajon_*` cũng được chép sang `common/` để bộ tiếng nào cũng dùng được.
- Crash cymbal (`common/crash_cymbal.wav`): ghép từ Suspended Cymbal 2 (`susCymb2_hit_fff1` + đầu tiếng `susCymb2_hit_stick_mf1`), cùng commit c1ea7bc, CC0; tải 22/12/2026, bản gốc ở `samples-src/vcsl/crash/`.
- Đã chỉnh sửa: cắt khoảng lặng đầu, chuẩn hoá mức to, cắt đuôi và làm nhỏ dần (`tools/prepare_samples.py`). Bản gốc chưa chỉnh: `samples-src/vcsl/` (không đóng gói vào app).
- Lưu ý: CC0 không cấp quyền nhãn hiệu; không dùng tên/logo Versilian hay VCSL làm thương hiệu sản phẩm.
- Rà soát giấy phép: 16/12/2026.

## Bộ Trống jazz (`jazz/`)

- Thư viện: Virtuosity Drums, Versilian Studios và Karoryfer Samples, tay trống Austin McMahon
- Repo: https://github.com/sfzinstruments/virtuosity_drums, commit 9f04cf9a734527edfbb0a4eee1f674e45bbf71bc
- Giấy phép: CC0 1.0 Universal (bản sao ở `LICENSE-VIRTUOSITY.txt`). Tải 55 file ngày 22/12/2026, bản gốc ở `samples-src/virtuosity/`.
- Đã chỉnh sửa (`tools/prepare_jazz.py`): trộn mic gần với mic giữa dàn, chỉnh âm sắc, cắt đuôi. Tom giữa = tom cao hạ cao độ; splash = crash phát nhanh gấp 1,7 rồi cắt ngắn. Không có china.
- Không dùng tên/logo Virtuosity, Versilian hay Karoryfer làm thương hiệu sản phẩm.
