import React, { useState, useEffect } from 'react'

export default function Register() {
    const [data, setData] = useState({ name: "", email: "" });
    const [error, setError] = useState({ name: "", email: "" });

    useEffect(() => {
        // Kiểm tra lỗi cho name
        if (data.name === "") {
            setError(prev => ({ ...prev, name: "name không được để trống" }));
        } else {
            setError(prev => ({ ...prev, name: "" }));
        }
        // Kiểm tra lỗi cho email
        if (data.email === "") {
            setError(prev => ({ ...prev, email: "email không được để trống" }));
        } else {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(data.email)) {
                setError(prev => ({ ...prev, email: "Email không hợp lệ" }));
            } else {
                setError(prev => ({ ...prev, email: "" }));
            }
        }
    }, [data]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setData({ ...data, [name]: value });
    };

    return (
        <div>
            <h2>Đăng ký thông tin</h2>
            <form>
                <div>
                    <label htmlFor="name">Họ tên: </label>
                    <br />
                    <input type="text" placeholder='Nhập họ tên...' onChange={handleChange} name='name' value={data.name} />
                    <p style={{ color: "red" }}>{error.name}</p>
                </div>
                <div>
                    <label htmlFor="email">Email: </label>
                    <br />
                    <input type="email" placeholder='example@gmail.com' onChange={handleChange} name='email' value={data.email} />
                    <p style={{ color: "red" }}>{error.email}</p>
                </div>
                <button type="submit">Đăng ký</button>
            </form>
        </div>
    )
}