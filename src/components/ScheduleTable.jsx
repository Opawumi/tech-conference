import React from 'react';

const ScheduleTable = () => {
  return (
    <section id="schedule" className="schedule">
      <h2>Conference Schedule</h2>
      <table>
        <thead>
          <tr>
            <th>Day</th>
            <th>Time</th>
            <th>Session</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Day 1</td>
            <td>10:00 AM</td>
            <td>Opening Ceremony</td>
          </tr>
          <tr>
            <td>Day 1</td>
            <td>12:00 PM</td>
            <td>AI to the World: Vision & Strategy</td>
          </tr>
          <tr>
            <td>Day 2</td>
            <td>9:00 AM</td>
            <td>Future of Frontend Development</td>
          </tr>
          <tr>
            <td>Day 2</td>
            <td>1:00 PM</td>
            <td>Workshop: Building with React & Vite and other unique Frame Works</td>
          </tr>
          <tr>
            <td>Day 3</td>
            <td>2:00 PM</td>
            <td>Closing Remarks & Awards</td>
          </tr>
        </tbody>
      </table>
    </section>
  );
};

export default ScheduleTable;
