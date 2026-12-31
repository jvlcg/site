"use client";

import { useEffect, useState } from "react";
import { guardar, lerGuardado } from "@/lib/guardado";
import { requestGyro } from "./useTilt";

type OrientationPermissionApi = { requestPermission?: () => Promise<string> };

/**
 * No iPhone e no iPad, o sensor de inclinação só funciona depois de um toque
 * que o autorize. Nos outros aparelhos ele já vem ligado, e o botão não
 * aparece. O pedido é um só por visita.
 *
 * Fica no pé do topo da página, no espaço vazio abaixo da foto, e só onde há
 * cena 3D. Já foi uma pílula solta no meio da tela, em todas as páginas e sem
 * jeito de fechar: cobria o texto e, na maioria delas, não ligava nada.
 */
export function GyroPrompt() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const api = window.DeviceOrientationEvent as unknown as OrientationPermissionApi;
    setShow(
      navigator.vendor.startsWith("Apple") &&
        window.matchMedia("(pointer: coarse)").matches &&
        typeof api?.requestPermission === "function" &&
        !lerGuardado("gyro-asked", "visita")
    );
  }, []);

  if (!show) return null;

  return (
    <button
      type="button"
      onClick={async () => {
        guardar("gyro-asked", "1", "visita");
        await requestGyro();
        setShow(false);
      }}
      className="btn-ghost btn-menor absolute bottom-4 left-1/2 z-10 w-max -translate-x-1/2 print:hidden"
    >
      Mover o fundo com o celular
    </button>
  );
}
