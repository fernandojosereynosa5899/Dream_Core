import * as THREE from 'three';
import {
  createBrokenGridFloorTexture,
  createBrokenHtmlSlabTexture,
} from '../proceduralTextures';
import { type EntitySpawnAnchor, type LiminalScene, PortalDoor } from './BaseLiminalScene';

export class BrokenWebScene implements LiminalScene {
  public readonly id = 'broken_web' as const;
  public readonly group = new THREE.Group();

  private slabs: THREE.Mesh[] = [];
  private brokenLinkMesh: THREE.Mesh;
  private portals: PortalDoor[] = [];

  constructor() {
    const ambient = new THREE.AmbientLight('#7DF9FF', 0.55);
    this.group.add(ambient);

    const redPt = new THREE.PointLight('#FF003C', 14, 28, 1.4);
    redPt.position.set(0, 4.5, -10);
    this.group.add(redPt);

    // Corrupted dark grid floor
    const gridTex = createBrokenGridFloorTexture();
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(64, 64),
      new THREE.MeshStandardMaterial({
        map: gridTex,
        emissiveMap: gridTex,
        emissive: '#ffffff',
        emissiveIntensity: 0.42,
        roughness: 0.8,
      })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.35;
    this.group.add(floor);

    // Floating broken 90s HTML slabs in the abyss
    const slabDefs: { title: string; body: string; pos: [number, number, number]; rot: number }[] = [
      { title: '404 Not Found', body: 'El archivo /hogar.html no existe.', pos: [-5.6, 2.8, -8.5], rot: 0.35 },
      { title: 'ERR_0314_MEM', body: 'No se pudo cargar tu reflejo.', pos: [5.8, 3.1, -9.2], rot: -0.38 },
      { title: 'img_rostro.gif [X]', body: 'Recurso dañado desde 1998.', pos: [-7.4, 4.2, -14.5], rot: 0.22 },
      { title: 'index.htm', body: 'Bienvenido. No cierres esta página.', pos: [7.2, 1.9, -15.0], rot: -0.25 },
      { title: 'ALERTA DE RED', body: 'Alguien sigue conectado a tu puerto.', pos: [0.0, 5.2, -17.5], rot: 0 },
    ];

    slabDefs.forEach((def, idx) => {
      const tex = createBrokenHtmlSlabTexture(def.title, def.body, false);
      const slab = new THREE.Mesh(
        new THREE.PlaneGeometry(3.2, 2.2),
        new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide })
      );
      slab.position.set(...def.pos);
      slab.rotation.y = def.rot;
      slab.userData = { baseY: def.pos[1], phase: idx * 1.4 };
      this.slabs.push(slab);
      this.group.add(slab);
    });

    // Interactive bleeding broken hyperlink monolith (Secret 7)
    const linkTex = createBrokenHtmlSlabTexture('salir.html (404)', 'CLIC PARA FORZAR SALIDA >>', true);
    this.brokenLinkMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(3.4, 2.3),
      new THREE.MeshBasicMaterial({ map: linkTex, side: THREE.DoubleSide })
    );
    this.brokenLinkMesh.position.set(0, 2.1, -8.2);
    this.brokenLinkMesh.userData = {
      interactiveType: 'broken_link',
      label: 'ENLACE ROTO: /salir.html (404)',
    };
    this.group.add(this.brokenLinkMesh);

    // Portals to Meatcore & Meadow
    this.portals.push(
      new PortalDoor(
        'meatcore',
        'ENTRAR A: CÁMARA VISCERAL (MEATCORE)',
        new THREE.Vector3(-4.6, 2.0, -13.5),
        0.26
      ),
      new PortalDoor(
        'meadow',
        'VOLVER A: LA PRADERA 1999',
        new THREE.Vector3(4.6, 2.0, -13.5),
        -0.26
      )
    );
    for (const portal of this.portals) {
      this.group.add(portal.group);
    }
  }

  public enter(_visitCount: number): void {}
  public exit(): void {}

  public update(_dt: number, elapsed: number, anomalyFactor: number): void {
    this.slabs.forEach((slab) => {
      slab.position.y = slab.userData.baseY + Math.sin(elapsed * 1.3 + slab.userData.phase) * 0.25;
      if (Math.sin(elapsed * 17 + slab.userData.phase) > 0.96) {
        slab.position.x += (Math.random() - 0.5) * 0.08;
      }
    });

    this.brokenLinkMesh.position.y = 2.1 + Math.sin(elapsed * 1.8) * 0.14;

    for (const portal of this.portals) {
      portal.update(elapsed, anomalyFactor);
    }
  }

  public getInteractiveObjects(): THREE.Object3D[] {
    return [...this.portals.map((p) => p.hitbox), this.brokenLinkMesh];
  }

  public getSpawnAnchors(): EntitySpawnAnchor {
    return {
      observerPos: new THREE.Vector3(-2.4, 2.1, -17.0),
      crtPos: new THREE.Vector3(3.2, 2.0, -10.5),
      eyeOrbitCenter: new THREE.Vector3(0, 5.4, -12.5),
    };
  }

  public dispose(): void {
    this.group.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        if (Array.isArray(obj.material)) {
          obj.material.forEach((m) => m.dispose());
        } else {
          obj.material.dispose();
        }
      }
    });
  }
}
