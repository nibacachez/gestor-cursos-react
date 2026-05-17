import { useEffect, useMemo, useState } from "react";
import "./App.css";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import CourseList from "./components/CourseList";
import { getCourses } from "./services/courseService";
import { useLocalStorage } from "./hooks/useLocalStorage";
function App() {
 const [courses, setCourses] = useState([]);
 const [searchTerm, setSearchTerm] = useState("");
 const [teacherFilter, setTeacherFilter] = useState("");
 const [favorites, setFavorites] = useLocalStorage("favoriteCourses", []);
 const [darkMode, setDarkMode] = useLocalStorage("darkMode", false);
 const [loading, setLoading] = useState(true);
 const [error, setError] = useState("");
 const loadCourses = async () => {
 try {
 setLoading(true);
 setError("");
 const data = await getCourses();
 setCourses(data);
 } catch (error) {
 setError(error.message || "Ocurrió un error inesperado.");
 } finally {
 setLoading(false);
 }
 };
 useEffect(() => {
 loadCourses();
 }, []);
 useEffect(() => {
 if (typeof window !== "undefined") {
 document.body.classList.toggle("dark", darkMode);
 }
 }, [darkMode]);
 const teacherOptions = useMemo(() => {
 return Array.from(new Set(courses.map((course) => course.teacherId))).sort(
 (a, b) => a - b
 );
 }, [courses]);
 const filteredCourses = useMemo(() => {
 const normalizedSearch = searchTerm.toLowerCase().trim();
 return courses.filter((course) => {
 const matchesSearch = course.title
 .toLowerCase()
 .includes(normalizedSearch);
 const matchesTeacher = teacherFilter
 ? course.teacherId === Number(teacherFilter)
 : true;
 return matchesSearch && matchesTeacher;
 });
 }, [courses, searchTerm, teacherFilter]);
 const favoritesByTeacher = useMemo(() => {
 return favorites.reduce((acc, course) => {
 const id = course.teacherId;
 acc[id] = (acc[id] || 0) + 1;
 return acc;
 }, {});
 }, [favorites]);
 const handleToggleFavorite = (course) => {
 const exists = favorites.some((fav) => fav.id === course.id);
 if (exists) {
 const updatedFavorites = favorites.filter((fav) => fav.id !== course.id);
 setFavorites(updatedFavorites);
 return;
 }
 setFavorites([...favorites, course]);
 };
 return (
 <main className={darkMode ? "app dark" : "app"}>
 <Header />
 <section className="summary">
 <p>Total de cursos: {courses.length}</p>
 <p>Favoritos: {favorites.length}</p>
 {Object.keys(favoritesByTeacher).length > 0 && (
 <div className="favorites-by-teacher">
 {Object.entries(favoritesByTeacher).map(([teacherId, count]) => (
 <p key={teacherId}>
 Docente {teacherId}: {count} favorito{count === 1 ? "" : "s"}
 </p>
 ))}
 </div>
 )}
 </section>
 <div className="controls">
 <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
 <div className="filter-row">
 <label htmlFor="teacher-filter">
 Filtrar por docente:
 <select
 id="teacher-filter"
 value={teacherFilter}
 onChange={(event) => setTeacherFilter(event.target.value)}
 >
 <option value="">Todos</option>
 {teacherOptions.map((teacherId) => (
 <option key={teacherId} value={teacherId}>
 {teacherId}
 </option>
 ))}
 </select>
 </label>
 <button
 type="button"
 className="btn toggle-theme"
 onClick={() => setDarkMode(!darkMode)}
 >
 {darkMode ? "Modo claro" : "Modo oscuro"}
 </button>
 </div>
 </div>
 {loading && <p className="message">Cargando cursos...</p>}
 {error && (
 <div className="error">
 <p>{error}</p>
 <button type="button" onClick={loadCourses}>
 Reintentar
 </button>
 </div>
 )}
 {!loading && !error && (
 <CourseList
 courses={filteredCourses}
 favorites={favorites}
 onToggleFavorite={handleToggleFavorite}
 />
 )}
 </main>
 );
}
export default App;