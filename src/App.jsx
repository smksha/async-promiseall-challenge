import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [rows, setRows] = useState([]);

  //important aspect is useEffect.

  useEffect(() => {
    async function fetchData() {
      //fetch people first
      const result = await fetch('https://swapi.py4e.com/api/people/');
      const peopleData = await result.json();
      console.log('peopleData', peopleData);

      //for people data map and promise
      const finalData = await Promise.all(
        //map peopledata
        peopleData.results.map(async (person) => {
          //films
          const films = await Promise.all(
            person.films.map((url) => fetch(url).then((res) => res.json()))
          );
          //vehicles
          const vehicles = await Promise.all(
            person.vehicles.map((url) => fetch(url).then((res) => res.json()))
          );

          return {
            name: person.name,
            films: films.map((film) => film.title),
            vehicles: vehicles.map((v) => v.name),
          };
        })
      );

      console.log('finalData', finalData);
      setRows(finalData);
    }

    fetchData();
  });
  return (
    <div>
      <h1>Table with parallel API calls </h1>
      <h2>PS- Lead experience engineer </h2>
      <h3>React Coding Round</h3>

      <div className="table_container">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Films</th>
              <th>Vehicles</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              return (
                <tr key={row.name}>
                  <td>{row.name}</td>
                  <td>{row.films.join(',') || ' '}</td>
                  <td>{row.vehicles.join(',') || ' '}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
