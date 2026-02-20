import '../Design/home.css';
import { Data } from '../data/dataPorto';
import ComponentsCard from '../component/componentCard';
import foto1 from '../images/foto1.jpeg';
import '../Design/card.css';
import { Dataproject } from '../data/dataProject';
import { ProjectCard } from '../component/componentCard';
import '../Design/Project.css';
import { useState } from 'react';
import Contact from './contact';

export default function Home() {
  const [useContact, setUseContact] = useState(false);

  const DirectContact = () => {
    setUseContact(true);
  };

  if (useContact === true) {
    return <Contact />;
  }

  return (
    <div>
      <section className="wrapper">
        <div class="part-1">
          <div className="picture-porto">
            <img className="profile" src={foto1} alt="My Profile" />
          </div>

          <div className="description">
            <span>
              Hello Everyone My name Is Yohanes Christiano Caling Bahur I'am A
              Software Engginer
            </span>
            <p>
              I'am A Software Engginering and right now I, am a Student in
              Pamulamg University and i have a some experience in software
              Engginer
            </p>
            <button
              className="button-wrapper"
              type="submit"
              onClick={DirectContact}
            >
              Klik Start !!
            </button>
          </div>
        </div>
      </section>
      <p class="Ability">This Is MY Ability</p>
      <div className="cards">
        {Data.map((data) => {
          return (
            <ComponentsCard
              key={data.id}
              nama={data.nama}
              deskripsi={data.deskripsi}
              imageURL={data.imageURL}
            />
          );
        })}
      </div>

      <div className="Project">
        <h1
          style={{
            textAlign: 'center',
            color: 'white',
            padding: '50px',
            margin: '50px',
            gap: '50px',
            fontSize: '50px',
          }}
        >
          MY PROJECT
        </h1>

        <div className="card-project">
          {Dataproject.map((data) => {
            return (
              // Link Project Portofolio

              <ProjectCard
                key={data.id}
                nama={data.nama}
                deskripsi={data.deskripsi}
                imagePJ={data.imagePJ}
                imagePJ1={data.imagePJ1}
                imagePJ2={data.imagePJ2}
                imagePJ3={data.imagePJ3}
                imagePJ4={data.imagePJ4}
              />

              // Link project Login Sederhana
            );
          })}
        </div>
      </div>
    </div>
  );
}
