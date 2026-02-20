const ComponentsCard = (props) => {
  return (
    <div className="card">
      <img
        style={{
          width: '100%',
          height: '200px',
          borderRadius: '10px 10px 0px 0px',
          gap: '50px',
        }}
        src={props.imageURL}
        alt="this is"
      />

      <div className="container">
        <h4>
          <b>{props.nama}</b>
        </h4>
        <p>{props.deskripsi}</p>
      </div>
    </div>
  );
};

const ProjectCard = (identity) => {
  return (
    <div className="cards-project">
      <img
        style={{
          width: '100%',
          height: '200px',
          borderRadius: '10px 10px 10px 10px',
          gap: '50px',
        }}
        src={identity.imagePJ}
        alt="This is my Project"
      />

      <div className="container-project">
        <h3>
          <b>{identity.nama}</b>
        </h3>
        <p>{identity.deskripsi}</p>
      </div>

      <div className="info-language">
        <img
          style={{
            width: '20%',
            height: '50px',
            borderRadius: '10px 10px 10px 10px',
          }}
          src={identity.imagePJ1}
          alt="This is my Project"
        />
        <img
          style={{
            width: '20%',
            height: '50px',
            borderRadius: '10px 10px 10px 10px',
          }}
          src={identity.imagePJ2}
          alt="This is my Project"
        />
        <img
          style={{
            width: '20%',
            height: '50px',
            borderRadius: '10px 10px 10px 10px',
          }}
          src={identity.imagePJ3}
          alt="This is my Project"
        />
        <img
          style={{
            width: '20%',
            height: '50px',
            borderRadius: '10px 10px 10px 10px',
          }}
          src={identity.imagePJ4}
          alt="This is my Project"
        />
      </div>
    </div>
  );
};

export { ProjectCard };
export default ComponentsCard;
