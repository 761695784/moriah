// À copier dans app/demo-3d/page.tsx après installation des dépendances 3D (voir README.md).
import { Demo3D } from "@/components/three/Demo3D";

export const metadata = { title: "Démo 3D" };

export default function Page() {
  return <Demo3D />;
}
