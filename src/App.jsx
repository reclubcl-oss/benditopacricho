import React from 'react';
import { Lightbulb, Handshake, Users, Settings, Video, Image } from 'lucide-react';
import './App.css';

function App() {
  return (
    <div className="landing-page">
      {/* Navbar Minimal */}
      <nav className="navbar container">
        <div className="logo text-gradient-purple">BENDITO CAPRICHO</div>
        <a href="#vitrina" className="btn-secondary">Ver Vitrinas</a>
      </nav>

      {/* Hero Section */}
      <header className="hero section-padding">
        <div className="container hero-content text-center animate-fade-in">
          <h2 className="subtitle text-gradient">ESTE PROYECTO INCREÍBLE</h2>
          <h1 className="title">
            El Siguiente Paso con Bendito Capricho y 
            <span className="text-gradient-purple d-block"> Transforma tu Proyecto</span>
          </h1>
          <p className="hero-text delay-100 animate-fade-in">
            Descubre nuestras exclusivas colecciones, únete a nuestra comunidad y haz brillar tu emprendimiento.
          </p>
          <div className="hero-actions delay-200 animate-fade-in">
            <a href="#vitrina" className="btn-primary">Descubrir Ahora</a>
          </div>
        </div>
      </header>

      {/* Quienes Somos Section */}
      <section id="quienes-somos" className="quienes-section">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="quienes-title">¿QUIÉNES SOMOS?</h2>
          </div>

          {/* Fila 1: 4 personas */}
          <div className="team-row team-row-4">
            {[
              { nombre: 'Cote!', area: 'Área Marketing y creación', Icono: Lightbulb },
              { nombre: 'Dani!', area: 'Área Comercial', Icono: Handshake },
              { nombre: 'David!', area: 'Área Logística', Icono: Users },
              { nombre: 'David!', area: 'Soporte Sitio Web', Icono: Users },
            ].map((member, i) => (
              <div key={i} className="team-card">
                <div className="team-avatar-circle"></div>
                <h3 className="team-member-name">{member.nombre}</h3>
                <p className="team-member-area">{member.area}</p>
                <span className="team-icon"><member.Icono size={20} strokeWidth={2} color="#7B2D8B" /></span>
              </div>
            ))}
          </div>

          {/* Fila 2: 5 personas */}
          <div className="team-row team-row-5">
            {[
              { nombre: 'Francis!', area: 'Área Administrativa', Icono: Settings },
              { nombre: 'Cami!', area: 'Área Administrativa', Icono: Settings },
              { nombre: 'David!', area: 'Área Fidelización', Icono: Users },
              { nombre: 'Fran!', area: 'Área Imagen y Marketing', Icono: Image },
              { nombre: 'Jhanns!', area: 'Área Grabación y Edición', Icono: Video },
            ].map((member, i) => (
              <div key={i} className="team-card">
                <div className="team-avatar-circle"></div>
                <h3 className="team-member-name">{member.nombre}</h3>
                <p className="team-member-area">{member.area}</p>
                <span className="team-icon"><member.Icono size={20} strokeWidth={2} color="#7B2D8B" /></span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Surprise / Bonos Section */}
      <section id="sorpresa" className="section-padding">
        <div className="container text-center">
          <div className="glass-card surprise-banner">
            <h2 className="title text-gradient-purple">¡INGRESAS A BENDITO CAPRICHO Y TE TENEMOS UNA GRAN SORPRESA!</h2>
            <h3 className="subtitle">BONOS EXCLUSIVOS</h3>
            
            <div className="bento-grid perks-grid mt-4">
              <div className="glass-card perk-item">
                <h4>Serás Parte Automáticamente</h4>
                <p className="text-secondary">De nuestra web que reúne a la comunidad.</p>
              </div>
              <div className="glass-card perk-item">
                <h4>Acceso Directo</h4>
                <p className="text-secondary">Grupos de difusión exclusivos por redes sociales.</p>
              </div>
              <div className="glass-card perk-item">
                <h4>Participación</h4>
                <p className="text-secondary">Participa en capacitaciones premium del ecosistema.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products / Vitrina */}
      <section id="vitrina" className="section-padding container">
        <div className="section-header text-center">
          <h2 className="title">CONOCE NUESTROS PRODUCTOS</h2>
          <h3 className="text-gradient-purple title-featured">VITRINA ADAPTABLE</h3>
        </div>

        <div className="pricing-container">
          <div className="glass-card pricing-card text-center">
            <div className="pricing-image"></div>
            <h3 className="pricing-title">Completa e Increíble</h3>
            <div className="pricing-price text-gradient-purple">$185.000</div>
            <ul className="pricing-features">
              <li>2 Repisas Fijas</li>
              <li>45x100 cm cada repisa</li>
              <li>Vitrina Adaptable Total</li>
              <li>Materiales Premium</li>
            </ul>
            <button className="btn-primary" onClick={() => alert('Integrar botón de pago/contacto web')}>¡La quiero!</button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonios" className="section-padding container">
        <div className="section-header text-center">
          <h2 className="title">¿Y QUÉ DICEN NUESTROS EMPRENDEDORES?</h2>
        </div>
        
        <div className="bento-grid testimonials-grid">
          <div className="glass-card testimonial-card">
            <p className="testimonial-text">"Se agradece todo lo que hacen. Se nota que disfrutan haciendo su labor. Los adoro."</p>
            <h4 className="testimonial-author">- Isabel, Emprendedora</h4>
          </div>
          <div className="glass-card testimonial-card">
            <p className="testimonial-text">"Es increíble el trabajo que hacen. Ver su dedicación me motivó a crear mi tienda."</p>
            <h4 className="testimonial-author">- Emprendedora Kawaii</h4>
          </div>
          <div className="glass-card testimonial-card">
            <p className="testimonial-text">"Mi experiencia ha sido maravillosa. Resolver todas mis dudas y ahora pertenezco a la familia Bendito Capricho."</p>
            <h4 className="testimonial-author">- Yamilet, Emprendedora</h4>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer-section text-center section-padding">
        <div className="container text-secondary">
          <div className="logo text-gradient-purple mb-2">BENDITO CAPRICHO © 2026</div>
          <p>Transforma tu futuro y haz crecer tu negocio con nosotros.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
