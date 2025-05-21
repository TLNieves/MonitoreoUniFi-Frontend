import React, { useState } from 'react';

const aps = [
  {
    name: 'AP1',
    mac: 'A8:A1:59:9E:A0:7B',
    ip: '192.168.0.1',
    id: '01',
  },
  {
    name: 'AP2',
    mac: 'B2:C3:4D:5E:6F:70',
    ip: '192.168.0.2',
    id: '02',
  },
  {
    name: 'AP3',
    mac: 'C1:D2:E3:F4:56:78',
    ip: '192.168.0.3',
    id: '03',
  },
];

const APPage = () => {
  const [selected, setSelected] = useState(0);

  return (
    <div className="container py-5">
      <div className="card shadow p-4">
        <h2 className="mb-4 text-center">Datos de Access Points</h2>
        <div className="row">
          <div className="col-md-4">
            <ul className="list-group">
              {aps.map((ap, idx) => (
                <li
                  key={ap.name}
                  className={`list-group-item ${selected === idx ? 'active' : ''}`}
                  style={{
                    cursor: 'pointer',
                    backgroundColor: selected === idx ? '#ff000f' : '#fff',
                    border: `1px solid #ff000f`,
                  }} // Custom styles for selected and unselected items
                  onClick={() => setSelected(idx)}
                >
                  {ap.name}
                </li>
              ))}
            </ul>
          </div>
          <div className="col-md-8">
            <table className="table table-bordered">
              <thead>
                <tr>
                  <th>MAC</th>
                  <th>IP</th>
                  <th>ID</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{aps[selected].mac}</td>
                  <td>{aps[selected].ip}</td>
                  <td>{aps[selected].id}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default APPage;