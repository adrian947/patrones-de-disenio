/**
 * ! Patrón Flyweight
 * Es un patrón de diseño estructural que nos permite usar objetos compartidos
 * para soportar eficientemente grandes cantidades de objetos.
 *
 * * Es útil cuando necesitamos una gran cantidad de objetos y queremos reducir
 * * la cantidad de memoria que utilizan.
 *
 * https://refactoring.guru/es/design-patterns/flyweight
 */

interface Location {
  display(coor: { x: number; y: number }): void;
}

class LocationIcon implements Location {
  private type: string;
  private iconImage: string;

  constructor(type: string, iconImage: string) {
    this.type = type;
    this.iconImage = iconImage;
  }

  display(coor: { x: number; y: number }): void {
    console.log(
      `Tipo: ${this.type} en (${coor.x}, ${coor.y}) con icono: ${this.iconImage}`,
    );
  }
}

// Fábrica de Flyweight

class LocationFactory {
  private icons: Record<string, LocationIcon> = {};

  getIcon(type: string, iconImage: string): LocationIcon {
    if (!this.icons[type]) {
      console.log('Creando instancia de ' + type);
      this.icons[type] = new LocationIcon(type, iconImage);
    }
    return this.icons[type];
  }
}

// Ejemplo de uso
const factory = new LocationFactory();
const hospitalIcon = factory.getIcon('hospital', 'hospital.png');
const schoolIcon = factory.getIcon('school', 'school.png');

hospitalIcon.display({ x: 10, y: 20 });
schoolIcon.display({ x: 15, y: 25 });
hospitalIcon.display({ x: 30, y: 40 });
