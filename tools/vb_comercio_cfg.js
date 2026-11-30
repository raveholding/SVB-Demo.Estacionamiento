/* V27.46 · configuración de esta demo para vb_comercio.js (datos fiscales de EJEMPLO) */
window.VBCOM_CFG={key:'parking',demo:true,
 legal_no_web:{"razon": "Estacionamiento 262 S.R.L.", "cuit": "30-71873365-7", "iva": "IVA Responsable Inscripto", "dom": "Mitre 262, A4400 Salta Capital", "wa": "+54 9 387 448-4132", "email": "vincularbusiness@gmail.com"},
 legalIframes:false,
 cobros:{billetera:'Mercado Pago',source:()=>{try{return VBCOM_SCAN(S);}catch(e){return [];}},admin:()=>true}
};
