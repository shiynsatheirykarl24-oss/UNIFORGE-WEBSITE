import "../styles/Work.css";

const workImage = "";

function Work() {
  return (
    <main className="work__page">
      <div className="work__gallery">
        <div className="work__dark"></div>
        <div className="work__orange"></div>
        <div className="work__image">
          {workImage && (
            <img className="work__photo" src={workImage} alt="Our work" />
          )}
        </div>
      </div>

      <h1 className="work__title">Work</h1>
    </main>
  );
}

export default Work;


