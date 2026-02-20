import '../Design/contact.css';
import software from '../images/software.png';

const DirectContact = () => {
  window.location.href = 'mailto:example@gmail.com';
};

export default function Contact() {
  return (
    <div>
      <div className="Contact">
        <div className="contact-content">
          <h1>Contact Me</h1>
          <p>
            Jika Anda tertarik untuk bekerja sama dengan saya atau memiliki
            pertanyaan, jangan ragu untuk menghubungi saya.
          </p>
          <div className="contact-content-inside">
            <div className="contact-content-inside-left">
              <img src={software} alt="This is my software" />
            </div>
            <div className="contact-content-inside-right">
              <span>Hubungi Via Email</span>
              <form action="">
                <input type="text" placeholder="Name" />
                <input type="email" placeholder="Email" />
                <input type="text" placeholder="Subject" />
                <textarea
                  name="Masukan Teks"
                  id="place-1"
                  cols="30"
                  rows="10"
                  placeholder="Masukan Teks"
                ></textarea>
                <button type="submit" onClick={DirectContact}>
                  Send
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
