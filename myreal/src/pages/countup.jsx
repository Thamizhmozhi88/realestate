import React from "react";

function ContactPage() {
  return (
    <div style={{ width: "100%", fontFamily: "Arial" }}>

      {/* ================= TOP SECTION WITH BACKGROUND IMAGE ================= */}
      <section
        style={{
          width: "94%",
          minHeight: "450px",
          backgroundImage:
            "url('https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          display: "flex",
          alignItems: "center",
          padding: "60px 40px",
          color: "white"
        }}
      >
        <div style={{ maxWidth: "450px" }}>
          <h2 style={{ fontSize: "40px", fontWeight: "bold", marginBottom: "10px" }}>
            Get In Touch
          </h2>

          <p style={{ lineHeight: "1.6", fontSize: "16px" }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec sed
            finibus nisi, sed dictum eros.
          </p>
        </div>
      </section>

      {/* ================= CONTACT ICON BOXES ================= */}
      <section style={{ padding: "50px 40px", background: "#f5f5f5" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "20px",
            maxWidth: "1100px",
            margin: "0 auto",
          }}
        >
          {[
            { icon: "📧", title: "Email", text: "hello@realestate.com" },
            { icon: "📱", title: "Call", text: "(929) 292-4758" },
            { icon: "🏢", title: "Office", text: "1234 Divi St, San Francisco, CA" },
          ].map((item) => (
            <div
              key={item.title}
              style={{
                background: "white",
                padding: "25px",
                textAlign: "center",
                borderRadius: "12px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
              }}
            >
              <div style={{ fontSize: "35px", marginBottom: "10px" }}>{item.icon}</div>
              <h4 style={{ fontSize: "18px", fontWeight: "bold" }}>{item.title}</h4>
              <p style={{ color: "#666" }}>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= FORM + MAP SECTION ================= */}
      <section style={{ padding: "60px 40px", background: "white" }}>
        <div
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "40px",
          }}
        >
          {/* LEFT FORM */}
          <div>
            <h3 style={{ fontSize: "26px", fontWeight: "bold", marginBottom: "10px" }}>
              Send a Message
            </h3>

            <p style={{ color: "#555", marginBottom: "20px" }}>
Get in touch with us            </p>

            <form style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
              <input
                type="text"
                placeholder="Name"
                style={{
                  padding: "12px",
                  borderRadius: "10px",
                  border: "1px solid #ccc",
                }}
              />

              <input
                type="email"
                placeholder="Email Address"
                style={{
                  padding: "12px",
                  borderRadius: "10px",
                  border: "1px solid #ccc",
                }}
              />

              <textarea
                rows="4"
                placeholder="Message"
                style={{
                  padding: "12px",
                  borderRadius: "10px",
                  border: "1px solid #ccc",
                }}
              ></textarea>

              <button
                style={{
                  padding: "12px",
                  background: "black",
                  color: "white",
                  borderRadius: "10px",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                Submit
              </button>
            </form>
          </div>

          {/* RIGHT MAP */}
          <div
            style={{
              width: "100%",
              height: "350px",
              borderRadius: "12px",
              overflow: "hidden",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            }}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.019569812894!2d-122.419415!3d37.774929!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c5e553c0b%3A0x8e66b6c9adbb6!2sSan%20Chennai%2C%20CA!5e0!3m2!1sen!2sus!4v1672539876543"
              width="100%"
              height="100%"
              style={{ border: "0" }}
              allowFullScreen
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer style={{ background: "black", color: "white", padding: "50px 40px" }}>
        <div
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "20px",
          }}
        >
          <div>
            <h4 style={{ marginBottom: "5px", fontWeight: "bold" }}>Email</h4>
            <p>hello@realestate.com</p>
          </div>

          <div>
            <h4 style={{ marginBottom: "5px", fontWeight: "bold" }}>Phone</h4>
            <p>(929) 292-4758</p>
          </div>

          <div>
            <h4 style={{ marginBottom: "5px", fontWeight: "bold" }}>Office</h4>
            <p>1234 Divi St, San Francisco, CA</p>
          </div>

          <div>
            <h4 style={{ marginBottom: "5px", fontWeight: "bold" }}>Subscribe</h4>
            <input
              type="email"
              placeholder="Email"
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "8px",
              }}
            />
            <button
              style={{
                marginTop: "10px",
                width: "100%",
                padding: "10px",
                background: "white",
                color: "black",
                borderRadius: "8px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              Subscribe
            </button>
          </div>
        </div>

        <p
          style={{
            marginTop: "30px",
            textAlign: "center",
            color: "#aaa",
            fontSize: "14px",
          }}
        >
          © 2024 Real Estate Agent | DreamHome Properties
        </p>
      </footer>
    </div>
  );
}
export default ContactPage;