import React, {useState} from "react";

export default function UserCreateForm({onCreate}) {
    const [form, setForm] = useState({
        name: '',
        email: '',
        password: '',
        role: 'user'
    });
    const onChange = (e) => {
        setForm({...form, [e.target.name]: e.target.value});
    }
    const onSubmit = (e) => {
        e.preventDefault();
        onCreate(form);
    }
    return (
        <form onSubmit={onSubmit}>
            <div className="mb-3">
                <label htmlFor="name" className="form-label">Name</label>
                <input type="text" className="form-control" id="name" name="name" value={form.name} onChange={onChange} required />
            </div>
            <div className="mb-3">
                <label htmlFor="email" className="form-label">Email</label>
                <input type="email" className="form-control" id="email" name="email" value={form.email} onChange={onChange} required />
            </div>
            <div className="mb-3">
                <label htmlFor="password" className="form-label">Password</label>
                <input type="password" className="form-control" id="password" name="password" value={form.password} onChange={onChange} required />
            </div>
            <div className="mb-3">
                <label htmlFor="role" className="form-label">Role</label>
                <select className="form-select" id="role" name="role" value={form.role} onChange={onChange}>
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                </select>
            </div>
            <button type="submit" className="btn btn-primary">Create User</button>
        </form>
    );
}   