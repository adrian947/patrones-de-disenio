/**
 * ! Patrón Facade
 * Este patrón proporciona una interfaz unificada para un conjunto de interfaces
 * en un subsistema.
 *
 * Facade define una interfaz de nivel más alto que hace que el subsistema
 * sea más fácil de usar.
 *
 * * Es útil cuando un subsistema es complejo o difícil de entender para
 * * proporcionar una interfaz simplificada para el cliente.
 *
 * https://refactoring.guru/es/design-patterns/facade
 */

import { COLORS } from '../helpers/colors.ts';

class Projector {
  turnOn() {
    console.log('Proyector encendido');
  }
  turnOff() {
    console.log('Proyector apagado');
  }
}

class SoundSystem {
  on() {
    console.log('Sistema de sonido encendido');
  }
  off() {
    console.log('Sistema de sonido apagado');
  }
}

class VideoPlayer {
  on() {
    console.log('Video encendido');
  }
  play(movie: string) {
    console.log('Reproduciendo: ' + movie);
  }
  stop() {
    console.log('Película detenida');
  }
  off() {
    console.log('Video apagado');
  }
}

class PopcornMaker {
  startPopping() {
    console.log('Haciendo palomitas');
  }
  stopPopping() {
    console.log('Máquina de palomitas apagada');
  }
}

interface HomeTheaterFacadeOp {
  projector: Projector;
  soundSysyem: SoundSystem;
  videoPlayer: VideoPlayer;
  popcornMaker: PopcornMaker;
}

class HomeTheaterFacade {
  private projector: Projector;
  private soundSysyem: SoundSystem;
  private videoPlayer: VideoPlayer;
  private popcornMaker: PopcornMaker;

  constructor({
    projector,
    soundSysyem,
    videoPlayer,
    popcornMaker,
  }: HomeTheaterFacadeOp) {
    this.projector = projector;
    this.soundSysyem = soundSysyem;
    this.videoPlayer = videoPlayer;
    this.popcornMaker = popcornMaker;
  }

  watchMovie(movie: string): void {
    console.log('%cPreparando para ver la pelicula', COLORS.blue);
    this.projector.turnOn();
    this.soundSysyem.on();
    this.popcornMaker.startPopping();
    this.videoPlayer.play(movie);
  }
  EndwatchMovie(): void {
    this.videoPlayer.stop();
    this.videoPlayer.off();
    this.projector.turnOff();
    this.soundSysyem.off();
    this.popcornMaker.stopPopping();
  }
}

(() => {
  const homeTheater = new HomeTheaterFacade({
    projector: new Projector(),
    soundSysyem: new SoundSystem(),
    videoPlayer: new VideoPlayer(),
    popcornMaker: new PopcornMaker(),
  });

  homeTheater.watchMovie('Los 3 chiflados');

  setTimeout(() => {
    homeTheater.EndwatchMovie();
  }, 2000);
})();
