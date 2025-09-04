import { useEffect, useState } from 'react';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';

const API = "http://localhost:4000";

function App() {
  const [form, setForm] = useState({ name: "", age: "", roll_num: "", email: "", department: "", phone: "", address: "", year: "" });
  const [people, setPeople] = useState([]);

  const [EditId, setEditId] = useState(null);
  const [EditForm, setEditForm] = useState({ name: "", age: "", roll_num: "", email: "", department: "", phone: "", address: "", year: "" });

  async function load() {
    const res = await axios.get(`${API}/`);
    setPeople(res.data);
  }

  useEffect(() => { load(); }, []);

  async function addPerson(e) {
    e.preventDefault();
    if (!form.name || !form.age || !form.roll_num || !form.email || !form.department || !form.phone || !form.address || !form.year) {
      return alert("Fill all fields");
    }

    await axios.post(`${API}/`, {
      name: form.name,
      age: Number(form.age),
      roll_num: form.roll_num,
      email: form.email,
      department: form.department,
      phone: Number(form.phone),
      address: form.address,
      year: form.year
    });

    setForm({ name: "", age: "", roll_num: "", email: "", department: "", phone: "", address: "", year: "" });
    load();
  }

  function startEdit(p) {
    setEditId(p._id);
    setEditForm({ name: p.name, age: p.age, roll_num: p.roll_num, email: p.email, department: p.department, phone: p.phone, address: p.address, year: p.year });
  }

  function cancelEdit() {
    setEditId(null);
  }

  async function saveEdit(id) {
    if (!EditForm.name || !EditForm.age || !EditForm.roll_num || !EditForm.email || !EditForm.department || !EditForm.address || !EditForm.phone || !EditForm.year) {
      return alert("Fill all fields");
    }

    const res = await axios.put(`${API}/${id}`, {
      name: EditForm.name,
      age: Number(EditForm.age),
      roll_num: EditForm.roll_num,
      email: EditForm.email,
      department: EditForm.department,
      phone: Number(EditForm.phone),
      address: EditForm.address,
      year: EditForm.year
    });

    const updatedPeople = people.map((p) =>
      p._id === id ? res.data : p
    );

    setPeople(updatedPeople);
    setEditId(null);
  }

  async function deletePerson(id) {
    await axios.delete(`${API}/${id}`);
    setPeople(people.filter((p) => p._id !== id));
  }

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <h2 className="text-center mb-4">BIT Students List</h2>
          <hr />
          <form onSubmit={addPerson}>
            <input
              type="text"
              className="form-control mb-3"
              placeholder="Enter name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
            <input
              type="number"
              className="form-control mb-3"
              placeholder="Enter age"
              value={form.age}
              onChange={(e) => setForm({ ...form, age: e.target.value })}
              required
            />
            <input
              type="text"
              className="form-control mb-3"
              placeholder="Enter roll number"
              value={form.roll_num}
              onChange={(e) => setForm({ ...form, roll_num: e.target.value })}
              required
            />
            <input
              type="text"
              className="form-control mb-3"
              placeholder="Enter Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
            <input
              type="text"
              className="form-control mb-3"
              placeholder="Enter Department"
              value={form.department}
              onChange={(e) => setForm({ ...form, department: e.target.value })}
              required
            />
            <input
              type="number"
              className="form-control mb-3"
              placeholder="Enter Phone Number"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              required
            />
            <input
              type="text"
              className="form-control mb-3"
              placeholder="Enter Address"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              required
            />
            <input
              type="text"
              className="form-control mb-3"
              placeholder="Enter Year"
              value={form.year}
              onChange={(e) => setForm({ ...form, year: e.target.value })}
              required
            />
            <button type="submit" className="btn btn-primary w-100">Create</button>
          </form>
        </div>
      </div>

      <div className="row mt-5">
        <div className="col">
          <h3 className="mb-3">Students List</h3>
          {people.length === 0 ? (
            <p>No students found</p>
          ) : (
            <table className="table table-bordered table-striped">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Age</th>
                  <th>Roll Number</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Phone</th>
                  <th>Address</th>
                  <th>Year</th>
                  <th style={{ width: "200px" }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {people.map((p) => (
                  <tr key={p._id}>
                    {EditId === p._id ? (
                      <>
                        <td>
                          <input type='text' className='form-control' value={EditForm.name} onChange={(e) => setEditForm({ ...EditForm, name: e.target.value })} />
                        </td>
                        <td>
                          <input type='number' className='form-control' value={EditForm.age} onChange={(e) => setEditForm({ ...EditForm, age: e.target.value })} />
                        </td>
                        <td>
                          <input type='text' className='form-control' value={EditForm.roll_num} onChange={(e) => setEditForm({ ...EditForm, roll_num: e.target.value })} />
                        </td>
                        <td>
                          <input type='text' className='form-control' value={EditForm.email} onChange={(e) => setEditForm({ ...EditForm, email: e.target.value })} />
                        </td>
                        <td>
                          <input type='text' className='form-control' value={EditForm.department} onChange={(e) => setEditForm({ ...EditForm, department: e.target.value })} />
                        </td>
                        <td>
                          <input type='number' className='form-control' value={EditForm.phone} onChange={(e) => setEditForm({ ...EditForm, phone: e.target.value })} />
                        </td>
                        <td>
                          <input type='text' className='form-control' value={EditForm.address} onChange={(e) => setEditForm({ ...EditForm, address: e.target.value })} />
                        </td>
                        <td>
                          <input type='text' className='form-control' value={EditForm.year} onChange={(e) => setEditForm({ ...EditForm, year: e.target.value })} />
                        </td>

                        <td>
                          <button className='btn btn-success me-2' onClick={() => saveEdit(p._id)}>Save</button>
                          <button className='btn btn-primary' onClick={cancelEdit}>Cancel</button>
                        </td>
                      </>
                    ) : (
                      <>
                        <td>{p.name}</td>
                        <td>{p.age}</td>
                        <td>{p.roll_num}</td>
                        <td>{p.email}</td>
                        <td>{p.department}</td>
                        <td>{p.phone}</td>
                        <td>{p.address}</td>
                        <td>{p.year}</td>
                        <td>
                          <button className='btn btn-warning me-2' onClick={() => startEdit(p)}>Edit</button>
                          <button className='btn btn-danger' onClick={() => deletePerson(p._id)}>Delete</button>
                        </td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
