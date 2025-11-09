import React, { useState } from "react";

const FormulariRegistre = () => {
  const [formData, setFormData] = useState({
    nom: "",
    cognom: "",
    data_naixement: "",
    correu: "",
    telefon: "",
    adreca: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  // ----------- Funciones de validación simples -----------
  const validarCorreu = (correu) =>
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(correu);

  const validarTelefon = (telefon) => /^\d{9}$/.test(telefon);

  const esMajorDAdat = (dataNaixement) => {
    if (!dataNaixement) return false;
    const [any, mes, dia] = dataNaixement.split("-").map(Number);
    const naix = new Date(any, mes - 1, dia);
    const avui = new Date();
    const fa18 = new Date(avui.getFullYear() - 18, avui.getMonth(), avui.getDate());
    return naix <= fa18;
  };

  // ----------- Validar todo el formulario -----------
  const validarFormulari = () => {
    const e = {};

    if (!formData.nom.trim()) e.nom = "El nom és obligatori.";
    if (!formData.cognom.trim()) e.cognom = "El cognom és obligatori.";
    if (!formData.data_naixement) {
      e.data_naixement = "La data de naixement és obligatòria.";
    } else if (!esMajorDAdat(formData.data_naixement)) {
      e.data_naixement = "Has de ser major d’edat (mínim 18 anys).";
    }
    if (!formData.correu.trim()) {
      e.correu = "El correu és obligatori.";
    } else if (!validarCorreu(formData.correu)) {
      e.correu = "El correu no és vàlid.";
    }
    if (!formData.telefon.trim()) {
      e.telefon = "El telèfon és obligatori.";
    } else if (!validarTelefon(formData.telefon)) {
      e.telefon = "El telèfon ha de tenir exactament 9 dígits.";
    }
    if (!formData.adreca.trim()) e.adreca = "L’adreça és obligatòria.";

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  // ----------- Manejadores -----------
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((f) => ({ ...f, [name]: value }));
    setErrors((err) => ({ ...err, [name]: "" }));
    setSuccess("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validarFormulari()) {
      console.log("Formulari vàlid:", formData);
      setSuccess("Registre completat amb èxit!");
      setFormData({
        nom: "",
        cognom: "",
        data_naixement: "",
        correu: "",
        telefon: "",
        adreca: "",
      });
      setErrors({});
    } else {
      setSuccess("");
    }
  };

  // ----------- Estilos básicos inline -----------
  const box = {
    maxWidth: "400px",
    margin: "40px auto",
    padding: "20px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    fontFamily: "sans-serif",
  };
  const label = { fontWeight: "bold", display: "block", marginBottom: "4px" };
  const input = {
    width: "100%",
    padding: "8px",
    marginBottom: "6px",
    border: "1px solid #ccc",
    borderRadius: "4px",
  };
  const error = { color: "red", fontSize: "13px", marginBottom: "10px" };
  const button = {
    width: "100%",
    padding: "10px",
    background: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  };
  const successBox = {
    background: "#d4edda",
    color: "#155724",
    border: "1px solid #c3e6cb",
    padding: "10px",
    borderRadius: "4px",
    marginBottom: "15px",
    textAlign: "center",
  };

  // ----------- Render -----------
  return (
    <div style={box}>
      <h2 style={{ textAlign: "center" }}>Formulari de Registre</h2>

      {success && <div style={successBox}>{success}</div>}

      <form onSubmit={handleSubmit}>
        <label style={label}>Nom</label>
        <input name="nom" value={formData.nom} onChange={handleChange} style={input} />
        {errors.nom && <div style={error}>{errors.nom}</div>}

        <label style={label}>Cognom</label>
        <input name="cognom" value={formData.cognom} onChange={handleChange} style={input} />
        {errors.cognom && <div style={error}>{errors.cognom}</div>}

        <label style={label}>Data de Naixement</label>
        <input
          type="date"
          name="data_naixement"
          value={formData.data_naixement}
          onChange={handleChange}
          style={input}
        />
        {errors.data_naixement && <div style={error}>{errors.data_naixement}</div>}

        <label style={label}>Correu Electrònic</label>
        <input
          type="email"
          name="correu"
          value={formData.correu}
          onChange={handleChange}
          style={input}
        />
        {errors.correu && <div style={error}>{errors.correu}</div>}

        <label style={label}>Telèfon</label>
        <input
          type="tel"
          name="telefon"
          value={formData.telefon}
          onChange={handleChange}
          style={input}
        />
        {errors.telefon && <div style={error}>{errors.telefon}</div>}

        <label style={label}>Adreça</label>
        <input
          name="adreca"
          value={formData.adreca}
          onChange={handleChange}
          style={input}
        />
        {errors.adreca && <div style={error}>{errors.adreca}</div>}

        <button type="submit" style={button}>
          Enviar Dades
        </button>
      </form>
    </div>
  );
};

export default FormulariRegistre;
