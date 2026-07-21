# ERP Landing Page

Project ini merupakah hasil pengerjaan untuk Test Frontend Coding Assignment pada KeDa Tech. Project ini dibangun dengan fokus pada UI yang modern, kemudahan dalam pengelolaan kodenya, serta sesuai ketentuan yang telah diberikan.

Berikut ini adalah dokumentasi mengenai teknologi (*tech stack*) dan struktur yang digunakan beserta alasan mengapa saya memilihnya:

## Tech Stack

*   **Vite**
    Sebagai *bundler* utama, saya pilih menggunakan Vite. Alasannya karena Vite mudah digunakan, konfigurasinya simpel, juga bersifat lite sehingga performance cepat, baik saat kita *running* server lokal maupun saat di-*build*.

*   **Ant Design (antd)**
    Untuk UI component, saya menggunakan *library* Ant Design. Library tersebut sangat praktis dan mempercepat pengerjaan. Daripada harus bikin *component* dari nol, dengan antd bisa langsung pakai component yang sudah proper dan jadi, sehingga waktu untuk development bisa jauh lebih singkat.

*   **Mingcute Icon (`@mingcute/react`)**
    Untuk kebutuhan ikon, saya pakai Mingcute karena lebih praktis. Tidak perlu lagi ribet download SVG satu-satu; ikonnya langsung bisa diambil karena sudah berbentuk *library* komponen React yang siap pakai.

*   **SCSS (Sass)**
    Untuk styling tiap className, saya menggunakan SCSS. Struktur kode yang bisa dibuat nested di SCSS cukup membantu untuk mempermudah membaca struktur code.

*   **Jest**
    Untuk pengujian (*unit testing*), saya menggunakan Jest bersama dengan React Testing Library. Saya menggunakan Jest karena menurut saya codenya mudah dipahami.

## Pendekatan Struktur Folder

Selain teknologi di atas, saya juga menerapkan pendekatan khusus untuk merapikan codebase:

*   **Pemisahan File Styles**
    Saya tidak menumpuk semua CSS di satu file global. Seluruh styles (SCSS) saya pisahkan langsung ke dalam folder tiap component dan page masing-masing. Tujuannya simpel: supaya kodenya bisa dengan mudah dibaca dan gampang di-tracking kalau suatu saat mau ngubah tampilan komponen tertentu.

*   **Folder Khusus Hooks**
    Saya membuat folder `hooks` yang terpisah dari komponen UI, supaya tiap fungsi dan *logic code* yang dipakai di tiap page atau component tidak numpuk jadi satu dengan elemen visual. Dengan dipisah begini, logic kodenya bisa dengan mudah dibaca dan lebih mudah di-tracking.

## Cara Menjalankan Project

Berikut adalah langkah-langkah untuk menjalankan project ini di lokal:

1. **Install Dependencies**
   Pastikan sudah menginstal Node.js di komputer, lalu jalankan perintah berikut di terminal:
   ```bash
   npm install
   ```

2. **Menjalankan Development Server**
   Untuk menjalankan aplikasi dan melihat hasilnya di *browser*, gunakan perintah:
   ```bash
   npm run dev
   ```

3. **Menjalankan Unit Testing**
   Untuk menjalankan seluruh modul pengujian (*unit testing*) komponen yang dibuat, gunakan perintah:
   ```bash
   npm run test
   ```

---
Semoga dokumentasi singkat ini dapat membantu memahami isi keseluruhan code dan repository.
<br>
Terimakasih
