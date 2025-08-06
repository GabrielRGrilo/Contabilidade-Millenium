import { useEffect, useState } from "react";

const useClient = () => {
  const [clientId, setClientId] = useState(null);
  const [clientName, setClientName] = useState("");

  useEffect(() => {
    const storedClientId = sessionStorage.getItem("selectedClientId");
    if (storedClientId) {
      setClientId(storedClientId);

      fetch(`http://localhost:3000/api/client/${storedClientId}`)
        .then((res) => {
          if (!res.ok) throw new Error("Erro ao buscar cliente");
          return res.json();
        })
        .then((data) => {
          if (data.nome) setClientName(data.nome);
        })
        .catch((err) => {
          console.error("Erro ao carregar cliente:", err);
        });
    }
  }, []);

  return { clientId, clientName };
};

export default useClient;
