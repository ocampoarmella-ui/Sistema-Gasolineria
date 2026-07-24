'use client';

import { useState, useRef, useEffect } from 'react';
import { dataService } from '@/lib/data-service';

interface VoiceSearchProps {
  onResults: (ventas: any[]) => void;
}

export function VoiceSearch({ onResults }: VoiceSearchProps) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [isSupported, setIsSupported] = useState(false);

  const recognitionRef = useRef<any>(null);


  useEffect(() => {

    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;


    if (SpeechRecognition) {

      setIsSupported(true);


      recognitionRef.current = new SpeechRecognition();


      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'es-ES';



      recognitionRef.current.onstart = () => {
        setIsListening(true);
      };



      recognitionRef.current.onend = () => {
        setIsListening(false);
      };



      recognitionRef.current.onresult = (event: any) => {

        const texto =
          event.results[0][0].transcript;


        setTranscript(texto);

      };



      recognitionRef.current.onerror = (event: any) => {

        console.error(
          "Error reconocimiento:",
          event.error
        );

        setIsListening(false);

      };

    }


  }, []);




  const startListening = () => {

    if (recognitionRef.current) {

      setTranscript('');

      recognitionRef.current.start();

    }

  };



  const stopListening = () => {

    if (recognitionRef.current) {

      recognitionRef.current.stop();

    }

  };





  const limpiarTexto = (texto:string)=>{

    const palabrasEliminar = [

      "buscar",
      "busca",
      "muéstrame",
      "muestrame",
      "mostrar",
      "ventas",
      "venta",
      "de",
      "del",
      "las",
      "los",
      "el",
      "la"

    ];


    let limpio = texto.toLowerCase();


    palabrasEliminar.forEach(
      palabra=>{

        limpio = limpio.replace(
          palabra,
          ''
        );

      }
    );


    return limpio.trim();

  };







  const handleSearch = async()=>{


    if(!transcript.trim()) return;



    const textoBusqueda =
      limpiarTexto(transcript);



    console.log(
      "Buscando:",
      textoBusqueda
    );



    const ventas =
      await dataService.getVentas();



    const resultados =
      ventas.filter((venta)=>{


        const placa =
          venta.placa
          .toLowerCase();



        const combustible =
          venta.combustible
          .toLowerCase();



        const surtidor =
          venta.surtidor_id
          .toString();



        const litros =
          venta.litros
          .toString();



        const total =
          venta.total
          .toString();




        return (

          placa.includes(textoBusqueda) ||

          combustible.includes(textoBusqueda) ||

          surtidor.includes(textoBusqueda) ||

          litros.includes(textoBusqueda) ||

          total.includes(textoBusqueda)

        );


      });



    console.log(
      "Resultados:",
      resultados
    );



    onResults(resultados);


  };






  if(!isSupported){

    return (

      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">

        <p className="text-sm text-yellow-800">

          ⚠️ Tu navegador no soporta búsqueda por voz.
          Usa Chrome o Edge.

        </p>

      </div>

    );

  }






  return (

    <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-orange-500">


      <h3 className="text-lg font-semibold text-gray-900 mb-4">

        🎤 Búsqueda por Voz de Ventas

      </h3>




      <div className="flex gap-3 items-center mb-3">


        <button

          onClick={startListening}

          disabled={isListening}

          className="px-4 py-2 bg-orange-500 hover:bg-orange-600 disabled:bg-gray-400 text-white rounded-lg"

        >

          {
            isListening
            ?
            "🔴 Escuchando..."
            :
            "🎙️ Hablar"
          }


        </button>





        <button

          onClick={stopListening}

          disabled={!isListening}

          className="px-4 py-2 bg-gray-500 text-white rounded-lg"

        >

          Detener

        </button>





        <button

          onClick={handleSearch}

          disabled={!transcript}

          className="px-4 py-2 bg-blue-500 disabled:bg-gray-400 text-white rounded-lg"

        >

          Buscar

        </button>


      </div>







      {
        transcript && (

          <div className="p-4 bg-gray-50 rounded-lg">

            <p className="text-sm text-gray-600">

              Texto detectado:

            </p>


            <p className="font-semibold text-gray-900">

              {transcript}

            </p>


          </div>

        )
      }






      <p className="text-xs text-gray-500 mt-3">

        Ejemplos:
        "Gasolina Premium",
        "Surtidor 2",
        "4587 ABC",
        "Diésel"

      </p>



    </div>

  );

}