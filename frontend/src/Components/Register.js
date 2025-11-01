import React from 'react'
import { useState, useEffect, useRef } from "react"
import emailjs from "emailjs-com";
import { useNavigate } from 'react-router-dom';
import '../ComponentCSS/Register.css';

const Register = ({ setProgress }) => {
    const navigator = useNavigate();
    const formRef = useRef(null);
    const [email, setEmail] = useState("");
    const [isemailValid, setValidemail] = useState(false);
    const [isemailValidAlumni, setValidemailalumni] = useState(false)
    const [otp, setOtp] = useState("");
    const [generatedOtp, setGeneratedOtp] = useState("");
    const [step, setStep] = useState("role");
    const [File, setFile] = useState("");
    const [text, setText] = useState([]);
    const [profile, setProfile] = useState("")
    const [previewProfile, setpreviewProfile] = useState("")
    const [ispass, setPass] = useState(false);
    const [credentials, setCredentials] = useState({
        name: "",
        program: "",
        studentID: "",
        class: "",
        contactNo: "",
        password: ""
    });
    const [credentialsisValid, setCredentialsisValid] = useState({
        name: false,
        program: false,
        studentID: false,
        class: false,
        contactNo: false,
        password: false
    });

    const [credentialsStaff, setCredentialsStaff] = useState({
        name: "",
        department: "",
        designation: "",
        employeeId: "",
        password: ""
    });
    const [credentialsisValidStaff, setCredentialsisValidStaff] = useState({
        name: false,
        department: false,
        designation: false,
        employeeId: false,
        password: false
    });

    const [credentialsAlumni, setCredentialsAlumni] = useState({
        name: "",
        branch: "",
        yearOfAdmission: "",
        yearOfGraduation: "",
        currentCompany: "",
        password: ""
    });
    const [LC, setLC] = useState("");
    const [adharCard, setadharCard] = useState("");
    const [previewLC, setpreviewLC] = useState("");
    const [previewAdhar, setpreviewAdhar] = useState("");
    const [showPopup, setShowPopup] = useState(false);
    const [currentPreview, setCurrentPreview] = useState("");
    const [gender, setGender] = useState("");
    const [role, setRole] = useState("");

    const handleLogin = () => {
        navigator("/login");
    }

    const openPreview = (previewUrl) => {
        setCurrentPreview(previewUrl);
        setShowPopup(true);
    }

    const closePreview = () => {
        setShowPopup(false);
        setCurrentPreview("");
    }

    const handleinput = (e) => {
        const value = e.target.value;
        setEmail(value);
        setValidemail(value.includes("@ternaengg.ac.in"));
        setValidemailalumni(value.includes("@gmail.com"))
    };

    const handleSendOTP = (e) => {
        e.preventDefault();
        setProgress(10)
        const otpValue = Math.floor(100000 + Math.random() * 900000).toString();
        setGeneratedOtp(otpValue);

        const templateParams = {
            email: email,
            passcode: otpValue,
        };
        setProgress(50)
        emailjs
            .send(
                "service_9lgrhko",     // Replace with your EmailJS Service ID
                "template_1tquosa",    // Replace with your Template ID
                templateParams,
                "-wtF5xBmZ4s0IXlyh"    // Replace with your Public Key
            )
            .then(
                (response) => {
                    console.log("SUCCESS!", response.status, response.text);
                    alert(`OTP sent successfully to ${email}`);
                    setStep("verifyOtp");
                },
                (error) => {
                    console.error("FAILED...", error);
                    alert("Failed to send OTP. Try again.");
                }
            );
        setProgress(100)
    }
    const verifyOtp = (e) => {
        e.preventDefault();
        setProgress(50)
        if (otp === generatedOtp) {
            alert("✅ OTP Verified Successfully!");
            setStep("done");
        } else {
            alert("❌ Invalid OTP. Please try again.");
        }
        setProgress(100)
    };

    const handleFile = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile) setFile(selectedFile);
    }

    const handleStudent = async (e) => {
        e.preventDefault();
        setProgress(20)
        try {
            if (
                Object.values(credentialsisValid).some(value => value === false) || // any field invalid
                !isemailValid || // email not valid
                !role ||          // role not selected
                !gender           // gender not selected
            ) {
                alert("❌ Please fill all fields correctly before submitting.");
                return;
            }
            const formData = new FormData();
            formData.append("name", credentials.name);
            formData.append("role", role);
            formData.append("program", credentials.program);
            formData.append("Class", credentials.class);
            formData.append("studentID", credentials.studentID);
            formData.append("contactNo", credentials.contactNo);
            formData.append("password", credentials.password);
            formData.append("gender", gender);
            formData.append("email", email);
            formData.append("Profile", profile);
            setProgress(50)
            const response = await fetch("http://localhost:5000/api/student/registerStudent", {
                method: "POST",
                body: formData
            });
            setProgress(80)
            const data = await response.json();
            if (!data.success) {
                alert(data.msg)
            } else {
                navigator("/")
                localStorage.setItem("token", data.token)
            }
            setProgress(100)
        } catch (error) {
            alert("Something went wrong...");
        }
    }

    const handleStaff = async (e) => {
        e.preventDefault();
        setProgress(20)
        try {
            if (Object.values(credentialsisValidStaff).some(value => value === false) || // any field invalid
                !isemailValid || // email not valid
                !role ||          // role not selected
                !gender) {
                alert("❌ Please fill all fields correctly before submitting.")
                return;
            }
            setProgress(50)
            const formData = new FormData();
            formData.append("name", credentialsStaff.name);
            formData.append("email", email);
            formData.append("role", role);
            formData.append("department", credentialsStaff.department);
            formData.append("designation", credentialsStaff.designation);
            formData.append("employeeId", credentialsStaff.employeeId);
            formData.append("gender", gender);
            formData.append("password", credentialsStaff.password);
            formData.append("Profile", profile);
            const response = await fetch("http://localhost:5000/api/staff/registerstaff", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: credentialsStaff.name,
                    email,
                    role,
                    department: credentialsStaff.department,
                    designation: credentialsStaff.designation,
                    employeeId: credentialsStaff.employeeId,
                    gender,
                    password: credentialsStaff.password
                })
            });
            setProgress(80)
            const data = await response.json();
            console.log(data);
            if (data.success) {
                alert("Register Successful");
            } else {
                alert(data.msg);
            }
            setProgress(100)
        } catch (error) {
            console.log(error);
            alert("Something went wrong...");
        }
    }

    const handleAlumni = async (e) => {
        e.preventDefault();
        setProgress(20)
        // Basic validation
        if (
            !isemailValidAlumni ||
            !ispass ||
            !LC ||
            !adharCard ||
            !gender ||
            Object.values(credentialsAlumni).some(value => value.trim() === "")
        ) {
            alert("❌ Please fill all fields correctly before submitting.");
            return;
        }
        setProgress(50)
        if (!LC || !adharCard || !LC.type.startsWith("image/") || !adharCard.type.startsWith("image/")) {
            alert("❌ Please upload valid image files for LC and Aadhaar Card.");
            return;
        }

        try {
            // Prepare form data for file upload
            const formData = new FormData();
            formData.append("name", credentialsAlumni.name);
            formData.append("branch", credentialsAlumni.branch);
            formData.append("yearOfAdmission", credentialsAlumni.yearOfAdmission);
            formData.append("yearOfGraduation", credentialsAlumni.yearOfGraduation);
            formData.append("currentCompany", credentialsAlumni.currentCompany);
            formData.append("email", email);
            formData.append("gender", gender);
            formData.append("role", role);
            formData.append("password", credentialsAlumni.password);
            formData.append("LC", LC);
            formData.append("adharCard", adharCard);
            formData.append("Profile", profile);
            const response = await fetch("http://localhost:5000/api/alumni/regsiteralumni", {
                method: "POST",
                body: formData,
            });

            const data = await response.json();
            console.log(data);
            setProgress(80)
            if (data.success) {
                alert("✅ Alumni registration successful! Your Accout will be verify first then you get the access to it");
                navigator("/");
            } else {
                alert("⚠️ Registration failed: " + data.msg);
            }
            setProgress(100)
        } catch (error) {
            console.error("Registration error:", error);
            alert("Something went wrong during registration.");
        }
    };

    const handleExtractText = async (e) => {
        e.preventDefault();
        setProgress(25)
        const formData = new FormData();
        formData.append("image", File);
        try {
            const response = await fetch("http://localhost:5000/api/upload/image", {
                method: "POST",
                body: formData,
            });
            setProgress(50)
            const data = await response.json();
            console.log(data.lines);
            setText(data.lines);
            setStep("textExtracted");
            setProgress(100)
        } catch (error) {
            console.log("Forntend :" + error);
        }
    }

    return (
        <div className="Register_container">
            <form className="Register_Box">
                <h2 className="register-title">Create Account</h2>

                <div className="user-type-section">
                    <div className="form-group">
                        <label>User Type <span className="required">*</span></label>
                        <select onChange={(e) => {
                            setRole(e.target.value);
                            setStep("enterEmail");
                        }} required>
                            <option value="">Select your role</option>
                            <option value="Student">Student</option>
                            <option value="Staff">Staff</option>
                            <option value="Alumni">Alumni</option>
                        </select>
                    </div>
                </div>

                {
                    role == "Student" && (
                        <>
                            {
                                step == "enterEmail" && (
                                    <div className="form-group full-width">
                                        <label>Email</label>
                                        <div>
                                            <input type="text" placeholder="Enter your Email" onChange={handleinput} value={email} style={{ border: isemailValid && "1px solid green" }} />
                                            <button onClick={handleSendOTP}>Send OTP</button>
                                        </div>
                                    </div>
                                )
                            }
                            {
                                step == "verifyOtp" && (
                                    <div className="form-group full-width">
                                        <label>OTP</label>
                                        <div>
                                            <input type="text" placeholder="Enter your OTP" onChange={(e) => setOtp(e.target.value)} value={otp} style={{ border: otp.length == 6 && "1px solid green" }} />
                                            <button onClick={verifyOtp}>Submit</button>
                                        </div>
                                    </div>
                                )
                            }
                            {
                                step == "done" && (
                                    <div className="form-group full-width">
                                        <label>College ID</label>
                                        <div>
                                            <input type="file" onChange={handleFile} />
                                            <button onClick={handleExtractText}>upload</button>
                                        </div>
                                    </div>
                                )
                            }

                            {
                                step == "textExtracted" && text && (
                                    <>
                                        <div className="form-row">
                                            <div className="form-group">
                                                <label>Name</label>
                                                <input type="text" name="name" placeholder="Enter user name" onChange={(e) => {
                                                    const val = e.target.value.trim().toLowerCase(); // normalize input
                                                    const found = text.some(line => line.toLowerCase() === val); // case-insensitive match

                                                    e.target.style.border = found
                                                        ? "2px solid green"  // found in lines
                                                        : "2px solid red";
                                                    setCredentialsisValid({ ...credentialsisValid, [e.target.name]: found ? true : false })
                                                    setCredentials({ ...credentials, [e.target.name]: e.target.value })
                                                }}
                                                    value={credentials.name} />
                                            </div>
                                            <div className="form-group">
                                                <label>Email</label>
                                                <input type="email" value={email} disabled />
                                            </div>
                                        </div>
                                        <div className="form-row">
                                            <div className="form-group">
                                                <label>Program</label>
                                                <input type="text" name="program" placeholder="Enter program name" onChange={(e) => {
                                                    const val = e.target.value.trim().toLowerCase(); // normalize input
                                                    const found = text.some(line => line.toLowerCase() === val); // case-insensitive match

                                                    e.target.style.border = found
                                                        ? "2px solid green"  // found in lines
                                                        : "2px solid red";
                                                    setCredentialsisValid({ ...credentialsisValid, [e.target.name]: found ? true : false })
                                                    setCredentials({ ...credentials, [e.target.name]: e.target.value })
                                                }}
                                                    value={credentials.program}

                                                />
                                            </div>
                                            <div className="form-group">
                                                <label>Student ID</label>
                                                <input type="text" name="studentID" placeholder="Enter StudentID" onChange={(e) => {
                                                    const val = e.target.value.trim().toLowerCase(); // normalize input
                                                    const found = text.some(line => line.toLowerCase() === val); // case-insensitive match

                                                    e.target.style.border = found
                                                        ? "2px solid green"  // found in lines
                                                        : "2px solid red";   // not found
                                                    setCredentialsisValid({ ...credentialsisValid, [e.target.name]: found ? true : false })
                                                    setCredentials({ ...credentials, [e.target.name]: e.target.value })
                                                }}
                                                    value={credentials.studentID}
                                                />
                                            </div>
                                        </div>
                                        <div className="form-row">
                                            <div className="form-group">
                                                <label>Class</label>
                                                <input type="text" name="class" placeholder="Enter Class" onChange={(e) => {
                                                    const val = e.target.value.trim().toLowerCase(); // normalize input
                                                    const found = text.some(line => line.toLowerCase() === val); // case-insensitive match

                                                    e.target.style.border = found
                                                        ? "2px solid green"  // found in lines
                                                        : "2px solid red";
                                                    setCredentialsisValid({ ...credentialsisValid, [e.target.name]: found ? true : false })
                                                    setCredentials({ ...credentials, [e.target.name]: e.target.value })
                                                }}
                                                    value={credentials.class}
                                                />
                                            </div>
                                            <div className="form-group">
                                                <label>Contact No.</label>
                                                <input type="tel" name="contactNo" placeholder="Enter ContactNo" onChange={(e) => {
                                                    const val = e.target.value.trim().toLowerCase(); // normalize input
                                                    const found = text.some(line => line.toLowerCase() === val); // case-insensitive match

                                                    e.target.style.border = found
                                                        ? "2px solid green"  // found in lines
                                                        : "2px solid red";
                                                    setCredentialsisValid({ ...credentialsisValid, [e.target.name]: found ? true : false })
                                                    setCredentials({ ...credentials, [e.target.name]: e.target.value })

                                                }}
                                                    value={credentials.contactNo}
                                                />
                                            </div>
                                        </div>
                                        <div className="form-row">
                                            <div className="form-group">
                                                <label>Gender</label>
                                                <select onChange={(e) => {
                                                    setGender(e.target.value);
                                                }}
                                                    value={gender}
                                                >
                                                    <option value="">Select Gender</option>
                                                    <option value="Male">Male</option>
                                                    <option value="Female">Female</option>
                                                </select>
                                            </div>
                                            <div className="form-group">
                                                <label>Password</label>
                                                <input
                                                    type="password"
                                                    name="password"
                                                    onChange={(e) => {
                                                        const val = e.target.value;
                                                        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;

                                                        if (!passwordRegex.test(val)) {
                                                            e.target.style.border = "2px solid red";
                                                            setCredentialsisValid({ ...credentialsisValid, [e.target.name]: false })
                                                        } else {
                                                            e.target.style.border = "2px solid green";
                                                            setCredentialsisValid({ ...credentialsisValid, [e.target.name]: true })
                                                        }

                                                        setCredentials({ ...credentials, [e.target.name]: val });
                                                    }}
                                                    value={credentials.password}
                                                    placeholder="Enter a strong password"
                                                />
                                            </div>

                                        </div>
                                        <div className="form-row">
                                            <div className="form-group">
                                                <label>Profile</label>
                                                <input type="file" name="Profile" onChange={(e) => {
                                                    setProfile(e.target.files[0]);
                                                    setpreviewProfile(URL.createObjectURL(e.target.files[0]));
                                                }}
                                                />
                                                {previewProfile && (
                                                    <button type="button" onClick={() => openPreview(previewProfile)} className="view-button">
                                                        View Profile
                                                    </button>
                                                )}
                                            </div>
                                            <div className="form-group">
                                            </div>
                                        </div>
                                        <button type="submit" onClick={handleStudent} className="submit-button">Submit Registration</button>
                                    </>
                                )
                            }
                        </>
                    )
                }
                {
                    role == "Staff" && (
                        <>
                            {
                                step == "enterEmail" && (
                                    <div className="form-group full-width">
                                        <label>Email</label>
                                        <div>
                                            <input type="text" placeholder="Enter your Email" onChange={handleinput} value={email} style={{ border: isemailValid && "1px solid green" }} />
                                            <button onClick={handleSendOTP}>Send OTP</button>
                                        </div>
                                    </div>
                                )
                            }
                            {
                                step == "verifyOtp" && (
                                    <div className="form-group full-width">
                                        <label>OTP</label>
                                        <div>
                                            <input type="text" placeholder="Enter your OTP" onChange={(e) => setOtp(e.target.value)} value={otp} style={{ border: otp.length == 6 && "1px solid green" }} />
                                            <button onClick={verifyOtp}>Submit</button>
                                        </div>
                                    </div>
                                )
                            }
                            {
                                step == "done" && (
                                    <div className="form-group full-width">
                                        <label>College ID</label>
                                        <div>
                                            <input type="file" onChange={handleFile} />
                                            <button onClick={handleExtractText}>upload</button>
                                        </div>
                                    </div>
                                )
                            }
                            {
                                step == "textExtracted" && text && (
                                    <>
                                        <div className="form-row">
                                            <div className="form-group">
                                                <label>Name</label>
                                                <input type="text" name="name" placeholder="Enter your name" onChange={(e) => {
                                                    const val = e.target.value.trim().toLowerCase(); // normalize input
                                                    const found = text.some(line => line.toLowerCase() === val); // case-insensitive match

                                                    e.target.style.border = found
                                                        ? "2px solid green"  // found in lines
                                                        : "2px solid red";
                                                    setCredentialsisValidStaff({ ...credentialsisValidStaff, [e.target.name]: found ? true : false })
                                                    setCredentialsStaff({ ...credentialsStaff, [e.target.name]: e.target.value })
                                                }}
                                                    value={credentialsStaff.name} />
                                            </div>
                                            <div className="form-group">
                                                <label>Email</label>
                                                <input type="email" value={email} disabled />
                                            </div>
                                        </div>
                                        <div className="form-row">
                                            <div className="form-group">
                                                <label>Department</label>
                                                <input type="text" name="department" placeholder="Enter department name" onChange={(e) => {
                                                    const val = e.target.value.trim().toLowerCase(); // normalize input
                                                    const found = text.some(line => line.toLowerCase() === val); // case-insensitive match

                                                    e.target.style.border = found
                                                        ? "2px solid green"  // found in lines
                                                        : "2px solid red";
                                                    setCredentialsisValidStaff({ ...credentialsisValidStaff, [e.target.name]: found ? true : false })
                                                    setCredentialsStaff({ ...credentialsStaff, [e.target.name]: e.target.value })
                                                }}
                                                    value={credentialsStaff.department}

                                                />
                                            </div>
                                            <div className="form-group">
                                                <label>Employee ID</label>
                                                <input type="text" name="employeeId" placeholder="Enter employee ID" onChange={(e) => {
                                                    const val = e.target.value.trim().toLowerCase(); // normalize input
                                                    const found = text.some(line => line.toLowerCase() === val); // case-insensitive match

                                                    e.target.style.border = found
                                                        ? "2px solid green"  // found in lines
                                                        : "2px solid red";   // not found
                                                    setCredentialsisValidStaff({ ...credentialsisValidStaff, [e.target.name]: found ? true : false })
                                                    setCredentialsStaff({ ...credentialsStaff, [e.target.name]: e.target.value })
                                                }}
                                                    value={credentialsStaff.employeeId}
                                                />
                                            </div>
                                        </div>
                                        <div className="form-row">
                                            <div className="form-group">
                                                <label>Designation</label>
                                                <input type="text" name="designation" placeholder="Enter designation" onChange={(e) => {
                                                    const val = e.target.value.trim().toLowerCase(); // normalize input
                                                    const found = text.some(line => line.toLowerCase() === val); // case-insensitive match

                                                    e.target.style.border = found
                                                        ? "2px solid green"  // found in lines
                                                        : "2px solid red";
                                                    setCredentialsisValidStaff({ ...credentialsisValidStaff, [e.target.name]: found ? true : false })
                                                    setCredentialsStaff({ ...credentialsStaff, [e.target.name]: e.target.value })
                                                }}
                                                    value={credentialsStaff.designation}
                                                />
                                            </div>
                                            <div className="form-group">
                                                <label>Gender</label>
                                                <select onChange={(e) => {
                                                    setGender(e.target.value);
                                                }}
                                                    value={gender}
                                                >
                                                    <option value="">Select Gender</option>
                                                    <option value="Male">Male</option>
                                                    <option value="Female">Female</option>
                                                </select>
                                            </div>
                                        </div>
                                        <div className="form-row">
                                            <div className="form-group">
                                                <label>Password</label>
                                                <input
                                                    type="password"
                                                    name="password"
                                                    onChange={(e) => {
                                                        const val = e.target.value;
                                                        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;

                                                        if (!passwordRegex.test(val)) {
                                                            e.target.style.border = "2px solid red";
                                                            setCredentialsisValidStaff({ ...credentialsisValidStaff, [e.target.name]: false })
                                                        } else {
                                                            e.target.style.border = "2px solid green";
                                                            setCredentialsisValidStaff({ ...credentialsisValidStaff, [e.target.name]: true });
                                                        }
                                                        setCredentialsStaff({ ...credentialsStaff, [e.target.name]: val });
                                                    }}
                                                    value={credentialsStaff.password}
                                                    placeholder="Enter a strong password"
                                                />
                                            </div>
                                            <div className="form-group">
                                                <label>Profile</label>
                                                <input type="file" name="Profile" onChange={(e) => {
                                                    setProfile(e.target.files[0]);
                                                    setpreviewProfile(URL.createObjectURL(e.target.files[0]));
                                                }}
                                                />
                                                {previewProfile && (
                                                    <button type="button" onClick={() => openPreview(previewProfile)} className="view-button">
                                                        View Profile
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                        <button type="submit" onClick={handleStaff} className="submit-button">Submit Registration</button>
                                    </>
                                )
                            }
                        </>
                    )
                }
                {
                    role == "Alumni" && (
                        <>
                            {step == "enterEmail" && (
                                <div className="form-group full-width">
                                    <label>Email</label>
                                    <div>
                                        <input type="text" placeholder="Enter your Email" onChange={handleinput} value={email} style={{ border: isemailValidAlumni && "1px solid green" }} />
                                        <button onClick={handleSendOTP}>Send OTP</button>
                                    </div>
                                </div>
                            )
                            }
                            {
                                step == "verifyOtp" && (
                                    <div className="form-group full-width">
                                        <label>OTP</label>
                                        <div>
                                            <input type="text" placeholder="Enter your OTP" onChange={(e) => setOtp(e.target.value)} value={otp} style={{ border: otp.length == 6 && "1px solid green" }} />
                                            <button onClick={verifyOtp}>Submit</button>
                                        </div>
                                    </div>
                                )
                            }
                            {
                                step == "done" && (
                                    <>
                                        <div className="form-row">
                                            <div className="form-group">
                                                <label>Name</label>
                                                <input type="text" name="name" placeholder="Enter your name" onChange={(e) => {
                                                    setCredentialsAlumni({ ...credentialsAlumni, [e.target.name]: e.target.value })
                                                }}
                                                    value={credentialsAlumni.name} />
                                            </div>
                                            <div className="form-group">
                                                <label>Email</label>
                                                <input type="email" value={email} disabled />
                                            </div>
                                        </div>
                                        <div className="form-row">
                                            <div className="form-group">
                                                <label>Branch</label>
                                                <input type="text" name="branch" placeholder="Enter branch name" onChange={(e) => {
                                                    setCredentialsAlumni({ ...credentialsAlumni, [e.target.name]: e.target.value })
                                                }}
                                                    value={credentialsAlumni.branch}

                                                />
                                            </div>
                                            <div className="form-group">
                                                <label>yearOfAdmission</label>
                                                <input type="text" name="yearOfAdmission" placeholder="Enter year of admission" onChange={(e) => {
                                                    setCredentialsAlumni({ ...credentialsAlumni, [e.target.name]: e.target.value })
                                                }}
                                                    value={credentialsAlumni.yearOfAdmission}
                                                />
                                            </div>
                                        </div>
                                        <div className="form-row">
                                            <div className="form-group">
                                                <label>yearOfGraduation</label>
                                                <input type="text" name="yearOfGraduation" placeholder="Enter year of graduation" onChange={(e) => {
                                                    setCredentialsAlumni({ ...credentialsAlumni, [e.target.name]: e.target.value })
                                                }}
                                                    value={credentialsAlumni.yearOfGraduation}
                                                />
                                            </div>
                                            <div className="form-group">
                                                <label>Gender</label>
                                                <select onChange={(e) => {
                                                    setGender(e.target.value);
                                                }}
                                                    value={gender}
                                                >
                                                    <option value="">Select Gender</option>
                                                    <option value="Male">Male</option>
                                                    <option value="Female">Female</option>
                                                </select>
                                            </div>
                                        </div>
                                        <div className='form-row'>
                                            <div className="form-group">
                                                <label>LC</label>
                                                <input type="file" name="LC" onChange={(e) => {
                                                    setLC(e.target.files[0]);
                                                    setpreviewLC(URL.createObjectURL(e.target.files[0]));
                                                }}
                                                />
                                                {previewLC && (
                                                    <button type="button" onClick={() => openPreview(previewLC)} className="view-button">
                                                        View LC
                                                    </button>
                                                )}
                                            </div>
                                            <div className="form-group">
                                                <label>Adhar Card</label>
                                                <input type="file" name="adharcard" onChange={(e) => {
                                                    setadharCard(e.target.files[0]);
                                                    setpreviewAdhar(URL.createObjectURL(e.target.files[0]));
                                                }}
                                                />
                                                {previewAdhar && (
                                                    <button type="button" onClick={() => openPreview(previewAdhar)} className="view-button">
                                                        View Adhar Card
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                        <div className="form-row">
                                            <div className="form-group">
                                                <label>Current Company</label>
                                                <input type="text" name="currentCompany" placeholder="Enter current company" onChange={(e) => {
                                                    setCredentialsAlumni({ ...credentialsAlumni, [e.target.name]: e.target.value })
                                                }}
                                                    value={credentialsAlumni.currentCompany}
                                                />
                                            </div>
                                            <div className="form-group">
                                                <label>Password</label>
                                                <input
                                                    type="password"
                                                    name="password"
                                                    onChange={(e) => {
                                                        const val = e.target.value;
                                                        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;

                                                        if (!passwordRegex.test(val)) {
                                                            e.target.style.border = "2px solid red";
                                                            setPass(false);
                                                        } else {
                                                            e.target.style.border = "2px solid green";
                                                            setPass(true);
                                                        }
                                                        setCredentialsAlumni({ ...credentialsAlumni, [e.target.name]: val });
                                                    }}
                                                    value={credentialsAlumni.password}
                                                    placeholder="Enter a strong password"
                                                />
                                            </div>
                                        </div>
                                        <div className="form-row">
                                            <div className="form-group">
                                                <label>Profile</label>
                                                <input type="file" name="Profile" onChange={(e) => {
                                                    setProfile(e.target.files[0]);
                                                    setpreviewProfile(URL.createObjectURL(e.target.files[0]));
                                                }}
                                                />
                                                {previewProfile && (
                                                    <button type="button" onClick={() => openPreview(previewProfile)} className="view-button">
                                                        View Profile
                                                    </button>
                                                )}
                                            </div>
                                            <div className="form-group">
                                            </div>
                                        </div>
                                        <button type="submit" onClick={handleAlumni} className="submit-button">Submit Registration</button>
                                    </>
                                )
                            }
                        </>
                    )
                }
                <p className="login-link">
                    Already have an account?
                    <span className="link-text" onClick={handleLogin}>Login</span>
                </p>
            </form>

            {/* Iframe Popup for Document Preview */}
            {showPopup && (
                <div className="popup-overlay" onClick={closePreview}>
                    <div className="popup-content" onClick={(e) => e.stopPropagation()}>
                        <div className="popup-header">
                            <h3>Document Preview</h3>
                            <button className="close-button" onClick={closePreview}>×</button>
                        </div>
                        <iframe
                            src={currentPreview}
                            title="Document Preview"
                            className="document-iframe"
                        />
                    </div>
                </div>
            )}
        </div>
    )
}

export default Register