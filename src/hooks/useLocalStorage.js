import { useCallback, useEffect, useState } from "react";
export const useLocalStorage = (key, initialValue) => {
 // Este hook debe usarse sólo para datos no sensibles.
 // No almacenar tokens, contraseñas u otra información confidencial.
 const readValue = () => {
 if (typeof window === "undefined") return initialValue;
 try {
 const storedValue = window.localStorage.getItem(key);
 return storedValue ? JSON.parse(storedValue) : initialValue;
 } catch (error) {
 console.error("Error leyendo localStorage:", error);
 return initialValue;
 }
 };
 const [value, setValue] = useState(readValue);
 useEffect(() => {
 if (typeof window === "undefined") return;
 try {
 window.localStorage.setItem(key, JSON.stringify(value));
 } catch (error) {
 console.error("Error guardando en localStorage:", error);
 }
 }, [key, value]);
 const removeItem = useCallback(() => {
 if (typeof window === "undefined") return;
 try {
 window.localStorage.removeItem(key);
 } catch (error) {
 console.error("Error eliminando localStorage:", error);
 }
 }, [key]);
 return [value, setValue, removeItem];
};
