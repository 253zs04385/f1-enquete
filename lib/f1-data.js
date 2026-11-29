'use strict';
// 2026 年シーズン開幕時点のチームとドライバー（FIA エントリーリストの表記）
// color はチームを見分けるための色、number はカーナンバー
const teams = [
  { name: 'McLaren Mastercard F1 Team', color: '#FF8000', drivers: [{ name: 'Lando Norris', number: 1 }, { name: 'Oscar Piastri', number: 81 }] },
  { name: 'Scuderia Ferrari HP', color: '#E8002D', drivers: [{ name: 'Charles Leclerc', number: 16 }, { name: 'Lewis Hamilton', number: 44 }] },
  { name: 'Oracle Red Bull Racing', color: '#3671C6', drivers: [{ name: 'Max Verstappen', number: 3 }, { name: 'Isack Hadjar', number: 6 }] },
  { name: 'Mercedes-AMG PETRONAS Formula One Team', color: '#27F4D2', drivers: [{ name: 'George Russell', number: 63 }, { name: 'Andrea Kimi Antonelli', number: 12 }] },
  { name: 'Aston Martin Aramco Formula One Team', color: '#229971', drivers: [{ name: 'Fernando Alonso', number: 14 }, { name: 'Lance Stroll', number: 18 }] },
  { name: 'BWT Alpine Formula One Team', color: '#0093CC', drivers: [{ name: 'Pierre Gasly', number: 10 }, { name: 'Franco Colapinto', number: 43 }] },
  { name: 'Atlassian Williams F1 Team', color: '#64C4FF', drivers: [{ name: 'Alexander Albon', number: 23 }, { name: 'Carlos Sainz', number: 55 }] },
  { name: 'Visa Cash App Racing Bulls F1 Team', color: '#6692FF', drivers: [{ name: 'Liam Lawson', number: 30 }, { name: 'Arvid Lindblad', number: 41 }] },
  { name: 'TGR Haas F1 Team', color: '#B6BABD', drivers: [{ name: 'Esteban Ocon', number: 31 }, { name: 'Oliver Bearman', number: 87 }] },
  { name: 'Audi Revolut F1 Team', color: '#F50537', drivers: [{ name: 'Nico Hülkenberg', number: 27 }, { name: 'Gabriel Bortoleto', number: 5 }] },
  { name: 'Cadillac Formula 1 Team', color: '#8C8C8C', drivers: [{ name: 'Sergio Pérez', number: 11 }, { name: 'Valtteri Bottas', number: 77 }] },
];

// ドライバーを 1 列に並べたリスト（投票の番号に使う）
const drivers = [];
teams.forEach((team) => {
  team.drivers.forEach((driver) => {
    drivers.push({ name: driver.name, number: driver.number, team: team.name, color: team.color });
  });
});

module.exports = {
  teams,
  drivers,
};
