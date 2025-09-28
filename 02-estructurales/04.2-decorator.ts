interface Character {
  descripcion(): string;
  estadisticas(): { ataque: number; defensa: number };
}

class BasicCharacter implements Character {
  descripcion(): string {
    return 'Personaje básico';
  }
  estadisticas(): { ataque: number; defensa: number } {
    return { ataque: 10, defensa: 10 };
  }
}

abstract class CharacterDecorator implements Character {
  protected character: Character;

  constructor(character: Character) {
    this.character = character;
  }

  descripcion(): string {
    return this.character.descripcion();
  }

  estadisticas(): { ataque: number; defensa: number } {
    return this.character.estadisticas();
  }
}

class HelmetDecorator extends CharacterDecorator {
  override descripcion(): string {
    return this.character.descripcion() + '\n * con Casco';
  }

  override estadisticas(): { ataque: number; defensa: number } {
    const stats = this.character.estadisticas();
    return { ataque: stats.ataque, defensa: stats.defensa + 5 };
  }
}

class ShieldDecorator extends CharacterDecorator {
  override descripcion(): string {
    return this.character.descripcion() + '\n * con Escudo';
  }

  override estadisticas(): { ataque: number; defensa: number } {
    const stats = this.character.estadisticas();
    return { ataque: stats.ataque, defensa: stats.defensa + 10 };
  }
}

class SwordDecorator extends CharacterDecorator {
  override descripcion(): string {
    return this.character.descripcion() + '\n * con Espada';
  }

  override estadisticas(): { ataque: number; defensa: number } {
    const stats = this.character.estadisticas();
    return { ataque: stats.ataque + 7, defensa: stats.defensa };
  }
}

class RingDecorator extends CharacterDecorator {
  override descripcion(): string {
    return this.character.descripcion() + '\n * con Anillo';
  }

  override estadisticas(): { ataque: number; defensa: number } {
    const stats = this.character.estadisticas();
    return { ataque: stats.ataque + 3, defensa: stats.defensa };
  }
}

function main() {
  let character: Character = new BasicCharacter();
  console.log('\nPersonaje inicial:', character.descripcion());
  console.log('Estadísticas:', character.estadisticas());

  character = new HelmetDecorator(character);
  console.log('\nCon Casco:', character.descripcion());
  console.log('Estadísticas:', character.estadisticas());

  character = new ShieldDecorator(character);
  console.log('\nCon Escudo:', character.descripcion());
  console.log('Estadísticas:', character.estadisticas());

  character = new SwordDecorator(character);
  console.log('\nCon Espada:', character.descripcion());
  console.log('Estadísticas:', character.estadisticas());

  character = new RingDecorator(character);
  console.log('\nCon Anillo:', character.descripcion());
  console.log('Estadísticas:', character.estadisticas());

  console.log('\n\n');
}

main();
