import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fonksyon sa a pral chèche lis kou yo sou sèvè back-end nou an
    const fetchCourses = async () => {
      try {
        // Nòt: Nan devlopman, adrès back-end la se http://localhost:5000
        // Codespaces ap jere koneksyon an pou nou.
        const response = await axios.get('http://localhost:5000/api/courses');
        setCourses(response.data);
      } catch (err) {
        setError('Pa ka chaje lis kou yo.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []); // [] vle di sa ap fèt yon sèl fwa lè paj la chaje

  if (loading) return <p>Chajman...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;

  return (
    <div>
      <h1>Lis Kou ki Disponib yo</h1>
      {courses.length > 0 ? (
        <ul>
          {courses.map((course) => (
            <li key={course.id}>
              <h2>{course.title}</h2>
              <p>Pa: {course.instructor.name}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p>Pa gen okenn kou ki disponib pou kounye a.</p>
      )}
    </div>
  );
}

export default App;