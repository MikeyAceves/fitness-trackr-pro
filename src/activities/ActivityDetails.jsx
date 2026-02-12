import { useState, useEffect } from "react";
import { getActivity, deleteActivity } from "../api/activities";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
export default function ActivityDetails() {
  const [activity, setActivity] = useState(null);
  const [error, setError] = useState(null);

  const { id } = useParams();
  const { token } = useAuth();

  const navigate = useNavigate();

  useEffect(() => {
    const syncActivity = async () => {
      const data = await getActivity(id);
      setActivity(data);
    };
    syncActivity();
  }, [id]);

  if (!activity) return <p>Loading...</p>;

  const tryDelete = async () => {
    setError(null);

    try {
      await deleteActivity(token, activity.id);
      navigate("/activities");
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <article className="activity-details">
      <h1>{activity.name}</h1>
      <p>{activity.description}</p>
      <footer>Creator: {activity.creatorName}</footer>
      {token && <button onClick={tryDelete}>Delete</button>}
      {error && <p role="alert">{error}</p>}
      <Link to="/activities">Back to all activities</Link>
    </article>
  );
}
