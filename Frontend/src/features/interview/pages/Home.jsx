import React, { useState } from 'react'
import "../style/home.scss"
import { useInterview } from '../hooks/useInterview.js'
import { useNavigate } from 'react-router'

const Home = () => {

    const { loading, generateReport, reports } = useInterview()
    const [jobDescription, setJobDescription] = useState("")
    const [selfDescription, setSelfDescription] = useState("")
    const [resumeFile, setResumeFile] = useState(null)

    const navigate = useNavigate()

    const handleGenerateReport = async (e) => {
        e.preventDefault()

        console.log("Sending file:", resumeFile)

        if (!resumeFile && !selfDescription) {
            alert("Please upload resume or enter self description")
            return
        }

        try {
            const data = await generateReport({
                jobDescription,
                selfDescription,
                resumeFile
            })

            console.log("Response:", data)

            navigate(`/interview/${data._id}`)
        } catch (err) {
            console.log("Error:", err)
            alert("Something went wrong")
        }
    }

    if (loading) {
        return (
            <main className='loading-screen'>
                <h1>Loading your interview plan...</h1>
            </main>
        )
    }

    return (
        <div className='home-page'>

            <header className='page-header'>
                <h1>Create Your Custom <span className='highlight'>Interview Plan</span></h1>
                <p>Let our AI analyze the job requirements and your unique profile to build a winning strategy.</p>
            </header>

            <div className='interview-card'>
                <div className='interview-card__body'>

                    {/* Job Description */}
                    <div className='panel panel--left'>
                        <div className='panel__header'>
                            <h2>Target Job Description</h2>
                        </div>
                        <textarea
                            onChange={(e) => setJobDescription(e.target.value)}
                            className='panel__textarea'
                            placeholder="Paste job description..."
                        />
                    </div>

                    <div className='panel-divider' />

                    {/* Profile */}
                    <div className='panel panel--right'>

                        {/* Upload Resume */}
                        <div className='upload-section'>
                            <label className='section-label'>Upload Resume</label>

                            <label className='dropzone' htmlFor='resume'>
                                <p>Click to upload PDF</p>

                                <input
                                    type='file'
                                    id='resume'
                                    hidden
                                    accept='.pdf,.doc,.docx'
                                    onChange={(e) => {
                                        const file = e.target.files[0]
                                        console.log("FILE SELECTED:", file)
                                        setResumeFile(file)
                                    }}
                                />
                            </label>

                            {/* Show selected file */}
                            {resumeFile && (
                                <p style={{ marginTop: "10px", color: "green" }}>
                                    Selected: {resumeFile.name}
                                </p>
                            )}
                        </div>

                        {/* OR */}
                        <div className='or-divider'><span>OR</span></div>

                        {/* Self Description */}
                        <textarea
                            onChange={(e) => setSelfDescription(e.target.value)}
                            className='panel__textarea panel__textarea--short'
                            placeholder="Write about yourself..."
                        />
                    </div>
                </div>

                {/* BUTTON */}
                <div className='interview-card__footer'>
                    <button
                        type="button"
                        onClick={handleGenerateReport}
                        className='generate-btn'
                    >
                        Generate My Interview Strategy
                    </button>
                </div>
            </div>

            {/* Reports */}
            {reports.length > 0 && (
                <section className='recent-reports'>
                    <h2>My Reports</h2>
                    <ul>
                        {reports.map(report => (
                            <li key={report._id}
                                onClick={() => navigate(`/interview/${report._id}`)}>
                                {report.title}
                            </li>
                        ))}
                    </ul>
                </section>
            )}

        </div>
    )
}

export default Home