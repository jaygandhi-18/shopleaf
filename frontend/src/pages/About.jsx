/* ==================== OLD CODE (COMMENTED OUT) ====================
import React from 'react';

const About = () => {
  const containerStyle = {
    maxWidth: '900px',
    margin: '0 auto',
    padding: '40px',
    background: '#18181b',
    borderRadius: '16px',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
    textAlign: 'center'
  };

  const socialBtnStyle = {
    display: 'inline-block',
    margin: '10px',
    padding: '10px 20px',
    background: '#27272a',
    color: '#fff',
    borderRadius: '8px',
    textDecoration: 'none',
    transition: 'all 0.3s ease',
    border: '1px solid rgba(255, 255, 255, 0.1)'
  };

  return (
    <div style={containerStyle}>
      <img
        src="/dp.jpg"
        alt="@theshivanshvasu"
        style={{ width: '180px', height: '180px', borderRadius: '50%', objectFit: 'cover', border: '4px solid #f97316', marginBottom: '20px', boxShadow: '0 4px 20px rgba(249, 115, 22, 0.4)' }}
      />
      <h2 style={{ fontSize: '2.5rem', marginBottom: '10px', color: '#fff' }}>About Me</h2>
      <h3 style={{ fontSize: '1.5rem', color: '#f97316', marginBottom: '15px' }}>Jay Gandhi (@theshivanshvasu)</h3>

      <p style={{ color: '#a1a1aa', fontSize: '1.2rem', lineHeight: '1.8', maxWidth: '600px', margin: '0 auto 30px auto' }}>
        <strong>Join the community and grow together!</strong> Welcome to my platform where we build, deploy, and scale highly engineered systems.
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px', marginTop: '20px' }}>
        <a href="https://theshivanshvasu.com" target="_blank" rel="noreferrer" style={socialBtnStyle}>🌐 Website</a>
        <a href="https://youtube.com/@shivanshvasu" target="_blank" rel="noreferrer" style={{ ...socialBtnStyle, background: 'rgba(239, 68, 68, 0.2)', borderColor: '#ef4444', color: '#ef4444' }}>📺 YouTube</a>
        <a href="https://instagram.com/theshivanshvasuofficial" target="_blank" rel="noreferrer" style={{ ...socialBtnStyle, background: 'rgba(236, 72, 153, 0.2)', borderColor: '#ec4899', color: '#ec4899' }}>📸 Instagram</a>
        <a href="https://www.linkedin.com/in/theshivanshvasu" target="_blank" rel="noreferrer" style={{ ...socialBtnStyle, background: 'rgba(59, 130, 246, 0.2)', borderColor: '#3b82f6', color: '#3b82f6' }}>💼 LinkedIn</a>
        <a href="https://x.com/theshivanshvasu" target="_blank" rel="noreferrer" style={socialBtnStyle}>✖️ X (Twitter)</a>
        <a href="https://whatsapp.com/channel/0029VbAWGE5ICVfcjjKTAS0B" target="_blank" rel="noreferrer" style={{ ...socialBtnStyle, background: 'rgba(16, 185, 129, 0.2)', borderColor: '#10b981', color: '#10b981' }}>💬 WhatsApp</a>
        <a href="https://linktr.ee/shivanshvasu" target="_blank" rel="noreferrer" style={socialBtnStyle}>🔗 Linktree</a>
      </div>
    </div>
  );
};

export default About;
==================== END OLD CODE ==================== */

import React from "react";

const About = () => {
  return (
    <div className="sl-page-card" style={{ textAlign: "center" }}>
      <img
        src="https://avatars.githubusercontent.com/u/215887071?v=4"
        alt="@jaygandhi18"
        style={{
          width: "160px",
          height: "160px",
          borderRadius: "50%",
          objectFit: "cover",
          border: "4px solid var(--sl-forest)",
          marginBottom: "20px",
        }}
      />
      <h2
        style={{
          fontSize: "30px",
          border: "none",
          padding: 0,
          marginBottom: "6px",
        }}>
        About Me
      </h2>
      <h3
        style={{
          fontSize: "18px",
          color: "var(--sl-forest)",
          marginBottom: "16px",
        }}>
        Jay Gandhi (@jaygandhi18)
      </h3>

      <p style={{ maxWidth: "600px", margin: "0 auto 28px", fontSize: "15px" }}>
        <strong style={{ color: "var(--sl-ink)" }}>E commerce project</strong>
      </p>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "10px",
        }}>
        <a
          href="https://jaygandhi18.online"
          target="_blank"
          rel="noreferrer"
          className="btn btn-outline">
          Website
        </a>
        <a
          href="https://instagram.com/jaygandhi_18"
          target="_blank"
          rel="noreferrer"
          className="btn btn-outline">
          Instagram
        </a>
        <a
          href="https://www.linkedin.com/in/jaygandhi18"
          target="_blank"
          rel="noreferrer"
          className="btn btn-outline">
          LinkedIn
        </a>
        <a
          href="https://github.com/jaygandhi-18"
          target="_blank"
          rel="noreferrer"
          className="btn btn-outline">
          GitHub
        </a>
      </div>
    </div>
  );
};

export default About;
