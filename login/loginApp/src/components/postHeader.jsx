import '../styles/global.css';

const PostHeader = () => {
    return (
        <div className="d-flex align-items-center justify-content-between p-2 border-bottom">
            <div className="d-flex align-items-center">
                {/* Icono del usuario */}
                <img
                    src="https://randomuser.me/api/portraits/men/1.jpg"
                    alt="Usuario"
                    className="rounded-circle me-2"
                    style={{ width: "40px", height: "40px" }}
                />
                <div className="d-flex flex-column">
                    <span className="fw-bold">Usuario</span>
                    <span className="text-muted" style={{ fontSize: "0.9em" }}>Hace 2 horas</span>
                </div>
            </div>
            <div className="d-flex align-items-center">
                {/* SVG de tres puntos */}
                <svg width="24" height="24" viewBox="0 0 24 24" style={{ cursor: "pointer", marginRight: "8px" }}>
                    <circle cx="5" cy="12" r="2" />
                    <circle cx="12" cy="12" r="2" />
                    <circle cx="19" cy="12" r="2" />
                </svg>
                {/* SVG de X */}
                <svg width="24" height="24" viewBox="0 0 24 24" style={{ cursor: "pointer" }}>
                    <line x1="6" y1="6" x2="18" y2="18" stroke="black" strokeWidth="2"/>
                    <line x1="6" y1="18" x2="18" y2="6" stroke="black" strokeWidth="2"/>
                </svg>
            </div>
        </div>
    );
};

export default PostHeader;