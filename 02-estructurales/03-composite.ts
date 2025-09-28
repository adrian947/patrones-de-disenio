/**
 * ! Patrón Composite
 * Es un patrón de diseño estructural que permite componer objetos
 * en estructuras de árbol para representar jerarquías.
 *
 * El patrón permite a los clientes tratar de manera uniforme a los objetos
 * individuales y a sus composiciones.
 *
 * * Es útil cuando necesitas tratar a los objetos individuales
 * * y a sus composiciones de manera uniforme, y la estructura
 * * de los objetos forma una jerarquía en árbol.
 *
 * https://refactoring.guru/es/design-patterns/composite
 *
 */
interface FileSystemComponent {
  showDetails(indentation?: string): void;
}

class File implements FileSystemComponent {
  constructor(private name: string, private size: number) {}

  showDetails(indentation: string = ''): void {
    console.log(
      `${indentation}- Archivo: ${this.name}, Tamaño: ${this.size}KB`,
    );
  }
}

class Folder implements FileSystemComponent {
  private contents: FileSystemComponent[] = [];
  private name: string;

  constructor(name: string) {
    this.name = name;
  }

  addFile(file: FileSystemComponent): void {
    this.contents.push(file);
  }

  showDetails(indentation: string = ''): void {
    console.log(`${indentation}+ Carpeta: ${this.name}`);
    this.contents.forEach((content) => {
      content.showDetails(indentation + '  ');
    });
  }
}

function main() {
  const file1 = new File('documento.txt', 15);
  const file2 = new File('imagen.png', 150);
  const file3 = new File('video.mp4', 2000);
  const file4 = new File('musica.mp3', 500);

  const folder1 = new Folder('Mis Documentos');
  folder1.addFile(file1);
  folder1.addFile(file2);

//   folder1.showDetails();

  const folder2 = new Folder('Mis Multimedia');
  folder2.addFile(file3);

//   folder2.showDetails();

  const rootFolder = new Folder('Raíz');
  rootFolder.addFile(folder1);
  rootFolder.addFile(folder2);
  rootFolder.addFile(file4);

  rootFolder.showDetails();
}

main();
