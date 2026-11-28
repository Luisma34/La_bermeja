import { useEffect, useState } from "react";
import { supabase } from "../../library/supabaseClient";

function AdminContact() {
  const [contactInfo, setContactInfo] = useState(null);

  useEffect(() => {
    async function loadContactInfo() {
      const { data, error } = await supabase
        .from("contact_info")
        .select("email, whatsapp, instagram")
        .limit(1)
        .single();

      if (error) {
        console.error("Error al cargar la información", error.message);
        return;
      }
      setContactInfo(data ?? null);
    }
    loadContactInfo();
  }, []);

  return(
    <p>{contactInfo}</p>
  )
}

export default AdminContact;
