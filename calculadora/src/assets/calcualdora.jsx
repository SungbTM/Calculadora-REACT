import { useState } from 'react'
import { FaExclamationTriangle } from 'react-icons/fa';
import { MdAlarm } from 'react-icons/md'
import { HiOutlineSearch } from 'react-icons/hi'
import React from 'react';

const Calculos = () => {

    const [peso, setPeso] = useState('');
  const [altura, setAltura] = useState('');
  const [sistema, setSistema] = useState('metrico'); // 'metrico' ou 'imperial'
  const [resultado, setResultado] = useState(null);

  const calcularIMC = () => {
    const p = parseFloat(peso);
    const a = parseFloat(altura);

    if (!p || !a || a === 0) {
      setResultado('Preencha os campos corretamente.');
      return;
    }

    let imc = 0;
    if (sistema === 'metrico') {
      imc = p / (a * a);
    } else {
      imc = (p / (a * a)) * 703;
    }

    setResultado(`Seu IMC é ${imc.toFixed(2)}`);
  };

  return (
    <div style={{ backgroundColor: 'gray', minHeight: '100vh', padding: '20px', fontFamily: 'Arial' }}>
      <h2 style={{ textAlign: 'center' }}>Calculadora de IMC</h2>
      <h2 className="text-4xl font-bold text-pink-600">TESTE TAILWIND</h2>
      <br></br>
      <button>Trocar a linguagem para (ingles)</button>
      <br></br>
    

      <div className='ml-20'>
        <label>
          <input
            type="radio"
            value="metrico"
            checked={sistema === 'metrico'}
            onChange={() => setSistema('metrico')}
          />
          Métrico (kilo gramas/metros)
        </label>
        <label className='ml-20'>
          <input
            type="radio"
            value="imperial"     
            checked={sistema === 'imperial'}
            onChange={() => setSistema('imperial')}
          />
          Imperial (libras/inches)
        </label>
      </div>
      <div className="ml-20 bg-grey p-10 mx-w-500 mx-auto text-center text-14">
            <div className="flex justify-center items-center h-40 border border-gray-300">
              <FaExclamationTriangle color="red" size={120} className='Center' />
              </div>
            <HiOutlineSearch size={40}/>
            <MdAlarm size={40}/>
  <strong>Importante:</strong> Na hora de informar a sua altura, utilize <strong>vírgula</strong> ( <code>,</code> ) como separador decimal para que o cálculo seja realizado corretamente!
  <br></br>
  <div className="flex justify-center items-center">
              <FaExclamationTriangle color="red" size={120} className='Center' />
              </div>
  <strong>Importante:</strong> E na hora de calcular na métrica americana de inches e pounds ou libras, na parte da altura você não usa <strong>virgula ( , )</strong>
</div>

      <div className="flex flex-col gap-2.5 max-w-300">
        <input
          type="number"
          placeholder={sistema === 'metrico' ? 'Peso (kg)' : 'Peso (lb)'}
          value={peso}
          onChange={(e) => setPeso(e.target.value)}
          style={{ padding: '10px', borderRadius: '8px', border: '6px solid #933DA7' }}
        />

        <input
          type="number"
          placeholder={sistema === 'metrico' ? 'Altura (m)' : 'Altura (in)'}
          value={altura}
          onChange={(e) => setAltura(e.target.value)}
          style={{ padding: '10px', borderRadius: '8px', border: '6px solid #DBF227' }}
        />
      </div>

      <div className="m-20">
        <button onClick={calcularIMC}  style={{ padding: '10px 20px', fontSize: '16px' }}>
          Calcular IMC
        </button>
      </div>

      {resultado && (
        <p style={{ fontSize: '32pt', marginTop: '20px' }}>{resultado}</p>
      )}
    </div>
  );
};


export default Calculos;