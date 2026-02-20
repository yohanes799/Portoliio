import foto1 from '../images/foto1.jpeg';
import '../Design/about.css';

export default function Hai() {
  return (
    <div>
      <div className="myAbout">
        <div className="myAbout-inside">
          <div className="myAbout-inside-left">
            <img src={foto1} alt="Software illustration" />
          </div>
          <div className="myAbout-inside-right">
            <h1>My Personal Information</h1>
            <div className="about1">
              <h2>IT Programer</h2>
              <p>
                Saya adalah seorang mahasiswa semester 6 jurusan teknik
                informatika di universitas Pamulang. sebagai mahasiswa teknik
                Informatika, fokus utama saya adalah merancang dan
                mengimplementasikan sistem yang efisien, terukur, dan stabil
                menggunakan *full-stack development*
              </p>
            </div>
            <div className="about2">
              <h2>Kontribusi Profesional</h2>
              <p>
                Saya Bertanggung Jawab dalam setiap pekerjaan yang saya lakukan,
                saya juga dapat bekerja sama dengan tim dan dapat beradaptasi
                dengan lingkungan baru. selain itu pengembangan Website
                *Self-Service* dan *Company Profile*. Semua solusi tersebut
                bertujuan meningkatkan efisiensi operasional dan mendukung
                pengambilan keputusan berbasis data.
              </p>
            </div>
            <div className="about3">
              <h2>Pengalaman Organisasi</h2>
              <p>
                Saya memiliki pengalaman dalam pengembangan sistem informasi
                akademik, sistem informasi manajemen, dan website perusahaan.
                Saya juga memiliki pengalaman dalam pengembangan sistem
                informasi akademik, sistem informasi manajemen, dan website
                perusahaan.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
