import React, { useState } from 'react';
import './App.css';

function App() {
  const [seccionActual, setSeccionActual] = useState('inicio');

  const contenidos = {
    inicio: {
      titulo: 'Bienvenido',
      contenido: `
        <p>Somos un despacho de abogados comprometido con brindar asesoría legal de excelencia. 
        Con años de experiencia en diversas áreas del derecho, nos dedicamos a defender los intereses 
        de nuestros clientes de manera profesional, ética y eficiente.</p>
        <p><strong>Contacto Directo:</strong></p>
        <p>📞 Teléfono: +34 912 345 678</p>
        <p>📧 Email: contacto@despachoabogados.es</p>
        <p>📍 Dirección: Calle Principal 123, Madrid, España</p>
        <p>🕐 Horario: Lunes a Viernes, 9:00 AM - 6:00 PM</p>
      `
    },
    contacto: {
      titulo: 'Contacto',
      contenido: `
        <p>¡Estamos aquí para ayudarte! Ponte en contacto con nosotros a través de los siguientes medios:</p>
        <p><strong>Información de Contacto:</strong></p>
        <p> Teléfono: +569 9585 6688</p>
        <p> Teléfono Secundario: +569 9585 6699</p>
        <p> Email Principal: contacto@despachoabogados.cl</p>
        <p> Email Consultas: consultas@despachoabogados.cl</p>
        <p> Dirección: Alameda 40, Santiago, Chile</p>
        <p> Horario de Atención: Lunes a Viernes, 9:00 AM - 6:00 PM</p>
        <p>Puedes también visitar nuestras redes sociales o enviarnos un mensaje a través del formulario de contacto.</p>
      `
    },
    servicios: {
      titulo: 'Servicios',
      contenido: `
        <p>Ofrecemos un amplio rango de servicios legales especializados para atender todas tus necesidades jurídicas:</p>
        <ul>
          <li>Asesoría legal integral</li>
          <li>Representación en juicio</li>
          <li>Defensa de derechos laborales</li>
          <li>Resolución de conflictos familiares</li>
          <li>Asesoramiento en derecho penal</li>
          <li>Gestión de propiedades</li>
          <li>Mediación y arbitraje</li>
          <li>Consultoría empresarial</li>
        </ul>
        <p>Contamos con un equipo de profesionales especializados en cada área para garantizar la mejor asesoría.</p>
      `
    },
    sobreNosotros: {
      titulo: 'Sobre Nosotros',
      contenido: `
        <p>Nuestro despacho fue fundado hace más de 20 años con el propósito de proporcionar servicios legales 
        de la más alta calidad a individuos, familias y empresas.</p>
        <p><strong>Nuestra Misión:</strong> Proteger los derechos e intereses de nuestros clientes mediante 
        una asesoría legal experta, ética y accesible.</p>
        <p><strong>Nuestra Visión:</strong> Ser el despacho de referencia en la región, reconocido por nuestra 
        excelencia profesional y compromiso con nuestros clientes.</p>
        <p><strong>Valores:</strong></p>
        <ul>
          <li>Integridad profesional</li>
          <li>Excelencia en el servicio</li>
          <li>Confidencialidad absoluta</li>
          <li>Compromiso con la justicia</li>
          <li>Innovación legal</li>
        </ul>
      `
    },
    precios: {
      titulo: 'Precios y Tarifas',
      contenido: `
        <p>Ofrecemos diferentes opciones de tarificación adaptadas a tus necesidades:</p>
        <p><strong>Consulta Inicial:</strong> 100.000 CLP</p>
        <p><strong>Asesoría Legal por Hora:</strong> 150.000 CLP - 250.000 CLP</p>
        <p><strong>Representación en Juicio:</strong> A negociar según complejidad</p>
        <p><strong>Contratos y Documentación:</strong> 200.000 CLP - 500.000 CLP</p>
        <p><strong>Asesoramiento Empresarial Anual:</strong> Desde 2,000,000 CLP</p>
        <p>Los precios pueden variar según la complejidad del caso y los servicios específicos requeridos. 
        Ofrecemos un análisis gratuito de tu situación para determinar la mejor solución.</p>
        <p><em>Nota: Estos precios son orientativos. Se proporcionará un presupuesto detallado tras la evaluación inicial.</em></p>
      `
    },
    derechoLaboral: {
      titulo: 'Derecho Laboral',
      contenido: `
        <p>Nos especializamos en proteger tus derechos como trabajador. Ofrecemos asesoría en:</p>
        <ul>
          <li>Despidos injustificados</li>
          <li>Conflictos laborales con el empleador</li>
          <li>Negociación de contratos</li>
          <li>Reclamación de salarios y prestaciones</li>
          <li>Acoso y mobbing laboral</li>
          <li>Seguridad social y pensiones</li>
          <li>Derechos sindicales</li>
        </ul>
        <p>Nuestros abogados laboralistas tienen amplia experiencia defendiendo a trabajadores ante cualquier 
        situación injusta en el ámbito laboral. Te acompañaremos en todo el proceso legal.</p>
      `
    },
    derechoFamilia: {
      titulo: 'Derecho de Familia',
      contenido: `
        <p>Entendemos que los asuntos familiares son delicados. Ofrecemos apoyo legal en:</p>
        <ul>
          <li>Divorcios y separaciones</li>
          <li>Custodia de menores</li>
          <li>Pensión alimenticia</li>
          <li>División de bienes matrimoniales</li>
          <li>Adopción</li>
          <li>Violencia doméstica</li>
          <li>Herencias y testamentos</li>
        </ul>
        <p>Nos comprometemos a resolver estos asuntos de manera amistosa cuando sea posible, pero también 
        estamos preparados para defender tus derechos en litigio si es necesario.</p>
      `
    },
    penal: {
      titulo: 'Derecho Penal',
      contenido: `
        <p>La defensa penal es nuestra especialidad. Representamos a nuestros clientes en casos de:</p>
        <ul>
          <li>Delitos contra la seguridad</li>
          <li>Fraude y estafas</li>
          <li>Violencia</li>
          <li>Robo y hurto</li>
          <li>Delitos informáticos</li>
          <li>Drogas y estupefacientes</li>
          <li>Conducción bajo influencias</li>
        </ul>
        <p>Garantizamos una defensa rigurosa y profesional, respetando todos tus derechos y buscando las 
        mejores soluciones posibles para tu caso.</p>
      `
    },
    derechoPropiedades: {
      titulo: 'Derecho de Propiedades',
      contenido: `
        <p>Asesoramos en todas las cuestiones relacionadas con la propiedad inmueble:</p>
        <ul>
          <li>Compraventa de propiedades</li>
          <li>Arrendamiento y desalojos</li>
          <li>Problemas de linderos</li>
          <li>Hipotecas y refinanciación</li>
          <li>Derechos de usufructo</li>
          <li>Servidumbres</li>
          <li>Acciones de propiedad</li>
        </ul>
        <p>Realizamos toda la documentación necesaria y te brindamos asesoramiento completo para que tus 
        transacciones inmobiliarias sean seguras y conformes a la ley.</p>
      `
    },
    derechoCivil: {
      titulo: 'Derecho Civil',
      contenido: `
        <p>Nuestro servicio de derecho civil cubre una amplia gama de asuntos civiles:</p>
        <ul>
          <li>Daño y perjuicio</li>
          <li>Responsabilidad civil</li>
          <li>Contratos civiles</li>
          <li>Reclamaciones de deudas</li>
          <li>Conflictos entre particulares</li>
          <li>Protección de derechos fundamentales</li>
          <li>Demandas diversas</li>
        </ul>
        <p>Contamos con abogados especializados que pueden ayudarte con cualquier cuestión de derecho civil 
        que requiera representación legal o asesoramiento profesional.</p>
      `
    }
  };

  const enlaces = [
    { id: 'inicio', label: 'Inicio', icono: '🏠' },
    { id: 'contacto', label: 'Contacto', icono: '📞' },
    { id: 'servicios', label: 'Servicios', icono: '⚖️' },
    { id: 'sobreNosotros', label: 'Sobre Nosotros', icono: 'ℹ️' },
    { id: 'precios', label: 'Precios', icono: '💰' },
    { id: 'derechoLaboral', label: 'Derecho Laboral', icono: '👔' },
    { id: 'derechoFamilia', label: 'Derecho de Familia', icono: '👨‍👩‍👧‍👦' },
    { id: 'penal', label: 'Derecho Penal', icono: '⚔️' },
    { id: 'derechoPropiedades', label: 'Derecho de Propiedades', icono: '🏠' },
    { id: 'derechoCivil', label: 'Derecho Civil', icono: '📋' }
  ];

  return (
    <div className="contenedor">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <h1>⚖️ Despacho de Abogados</h1>
          <p className="subtitulo">Asesoría Legal Profesional</p>
        </div>
      </header>

      <div className="main-content">
        {/* Menú Lateral */}
        <nav className="sidebar">
          <ul className="menu">
            {enlaces.map((enlace) => (
              <li key={enlace.id}>
                <button
                  className={`btn-menu ${seccionActual === enlace.id ? 'activo' : ''}`}
                  onClick={() => setSeccionActual(enlace.id)}
                >
                  <span className="icono">{enlace.icono}</span>
                  <span className="texto">{enlace.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contenido Principal */}
        <main className="contenido">
          <div className="contenido-card">
            <h2>{contenidos[seccionActual].titulo}</h2>
            <div
              className="contenido-texto"
              dangerouslySetInnerHTML={{ __html: contenidos[seccionActual].contenido }}
            />
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2025 Despacho de Abogados. Todos los derechos reservados. | Confidencialidad garantizada</p>
      </footer>
    </div>
  );
}

export default App;
