import { useParams, useNavigate } from 'react-router-dom';

const HobbyDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // ეს მონაცემები იდეალურ შემთხვევაში ცალკე ფაილში უნდა გქონდეს
  const hobbyData = {
    1: { title: "Playing Chess", text: "Random text why you like this hobby and how often you do it." },
    2: { title: "Reading Book", text: "Books help me learn new things and relax." }
  };

  const hobby = hobbyData[id];

  return (
    <div className="page hobby-detail">
      <button onClick={() => navigate(-1)} className="back-btn">← Back</button>
      {hobby ? (
        <div className="detail-content">
          <h1>{hobby.title}</h1>
          <p>{hobby.text}</p>
        </div>
      ) : <p>Hobby not found</p>}
    </div>
  );
};

export default HobbyDetail;