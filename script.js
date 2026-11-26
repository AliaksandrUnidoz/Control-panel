const body = document.body
const langValue = [
    'pl',
    'en',
    'de',
    'fr',
    'es',
    'ro',
    'bg',
    'hu'
]

const translations = {
    pl: {
        panelTitle: "Panel Sterowania",
        systemStatusTitle: "Status systemu",
        systemReady: "SYSTEM GOTOWY",
        noErrors: "Brak błędów",
        systemError: "BŁĄD",
        error: "Błąd",
        workModeTitle: "Tryb pracy",
        manualMode: "Tryb Manualny",
        batteryTitle: "Stan baterii",
        batteryState: "NAŁADOWANA",
        batteryInfo: "Bateria gotowa do pracy",
        lowBattery: "Niski poziom baterii",
        startProgramTitle: "Start Programu",
        btnProgram1: "Program 1",
        btnProgram2: "Program 2",
        btnProgram3: "Program 3",
        operationControlTitle: "Kontrola operacji",
        stopBtn: "STOP",
        pauseBtn: "PAUZA",
        resetBtn: "RESET",
        waterBtn: "SPUST WODY",
        settingsTitle: "Ustawienia parametrów",
        settingsProgram1: "Prog 1",
        settingsProgram2: "Prog 2",
        settingsProgram3: "Prog 3",
        advancedBtn: "Zaawansowane",
        workTime: "Czas pracy robota: ",
        unitMm: "mm",
        robotAlt: "Robot przemysłowy",
        program1Title: "Zmiana parametrów programu N1",
        program2Title: "Zmiana parametrów programu N2",
        program3Title: "Zmiana parametrów programu N3",
        advancedTitle: "Zaawansowane parametry robota",
        programFieldRobotPosition: "Pozycja robota [mm]:",
        programFieldRobotVelocity: "Prędkość robota:",
        programFieldArmVelocity: "Prędkość ramienia:",
        programFieldArmRightPosition: "Prawa pozycja ramienia [mm]:",
        programFieldArmLeftPosition: "Lewa pozycja ramienia [mm]:",
        saveSettings: "Zapisz ustawienia",
        advancedManualVelocityLabel: "Prędkość robota w trybie ręcznym:",
        advancedFrontLimitLabel: "Minimalna odległość z przodu:",
        advancedAlignmentDifferenceLabel: "Dopuszczalna różnica wyrównania się:",
        advancedMinFullWashAngleLabel: "Minimalny dystans do pełnego obrotu ramienia:",
        advancedSensorArmDistanceLabel: "Dystans między prawym czujnikiem a ramieniem:",
        advancedFrontCorrectionLabel: "Korekta skręcania:",
        advancedStepsLabel: "Ilość kroków:",
        advancedWashVelocityLabel: "Prędkość ramienia w trybie ręcznym:",
        advancedWashCountTitle: "Ilość mycia",
        advancedWashStartLabel: "start:",
        advancedWashStopLabel: "stop:",
        advancedArmDetectionTitle: "Pozycja ramienia podczas wykrywania obiektu",
        advancedArmLeftLabel: "lewa:",
        advancedArmRightLabel: "prawa:",
        advancedRobotSpeedTitle: "Prędkość robota przy",
        advancedPositioningLabel: "pozycjonowaniu:",
        advancedAlignmentLabel: "wyrównaniu:",
        advancedTurningLabel: "skręcaniu:",
        advancedDriveHysteresisTitle: "Histereza jazdy robota",
        advancedPlusLabel: "plus:",
        advancedMinusLabel: "minus:"
    },
    en: {
        panelTitle: "Control Panel",
        systemStatusTitle: "System Status",
        systemReady: "SYSTEM READY",
        noErrors: "No errors",
        systemError: "ERROR",
        error: "Error",
        workModeTitle: "Operating Mode",
        manualMode: "Manual Mode",
        automaticMode: "Automatic Mode",
        batteryTitle: "Battery Status",
        batteryState: "CHARGED",
        batteryInfo: "Battery ready for operation",
        lowBattery: "Low battery level",
        startProgramTitle: "Program Start",
        btnProgram1: "Program 1",
        btnProgram2: "Program 2",
        btnProgram3: "Program 3",
        operationControlTitle: "Operation Control",
        stopBtn: "STOP",
        pauseBtn: "PAUSE",
        resetBtn: "RESET",
        waterBtn: "WATER DRAIN",
        settingsTitle: "Parameter Settings",
        settingsProgram1: "Prog 1",
        settingsProgram2: "Prog 2",
        settingsProgram3: "Prog 3",
        advancedBtn: "Advanced",
        workTime: "Robot work time: ",
        unitMm: "mm",
        robotAlt: "Industrial robot",
        program1Title: "Program 1 parameter change",
        program2Title: "Program 2 parameter change",
        program3Title: "Program 3 parameter change",
        advancedTitle: "Advanced robot parameters",
        programFieldRobotPosition: "Robot position [mm]:",
        programFieldRobotVelocity: "Robot speed:",
        programFieldArmVelocity: "Arm speed:",
        programFieldArmRightPosition: "Right arm position [mm]:",
        programFieldArmLeftPosition: "Left arm position [mm]:",
        saveSettings: "Save settings",
        advancedManualVelocityLabel: "Robot speed in manual mode:",
        advancedFrontLimitLabel: "Minimum distance from the front:",
        advancedAlignmentDifferenceLabel: "Allowed alignment difference:",
        advancedMinFullWashAngleLabel: "Minimum distance to full arm rotation:",
        advancedSensorArmDistanceLabel: "Distance between the right sensor and the arm:",
        advancedFrontCorrectionLabel: "Turning correction:",
        advancedStepsLabel: "Number of steps:",
        advancedWashVelocityLabel: "Arm speed in manual mode:",
        advancedWashCountTitle: "Washing count",
        advancedWashStartLabel: "start:",
        advancedWashStopLabel: "stop:",
        advancedArmDetectionTitle: "Arm position during object detection",
        advancedArmLeftLabel: "left:",
        advancedArmRightLabel: "right:",
        advancedRobotSpeedTitle: "Robot speed when",
        advancedPositioningLabel: "positioning:",
        advancedAlignmentLabel: "aligning:",
        advancedTurningLabel: "turning:",
        advancedDriveHysteresisTitle: "Robot drive hysteresis",
        advancedPlusLabel: "plus:",
        advancedMinusLabel: "minus:"
    },
    de: {
        panelTitle: "Steuerpanel",
        systemStatusTitle: "Systemstatus",
        systemReady: "SYSTEM BEREIT",
        noErrors: "Keine Fehler",
        systemError: "FEHLER",
        error: "Fehler",
        workModeTitle: "Betriebsmodus",
        manualMode: "Manueller Modus",
        automaticMode: "Automatischer Modus",
        batteryTitle: "Batteriestatus",
        batteryState: "GELADEN",
        batteryInfo: "Batterie betriebsbereit",
        lowBattery: "Niedriger Batteriestand",
        startProgramTitle: "Programmstart",
        btnProgram1: "Programm 1",
        btnProgram2: "Programm 2",
        btnProgram3: "Programm 3",
        operationControlTitle: "Betriebssteuerung",
        stopBtn: "STOP",
        pauseBtn: "PAUSE",
        resetBtn: "RESET",
        waterBtn: "WASSER ABLASS",
        settingsTitle: "Parametereinstellungen",
        settingsProgram1: "Prg 1",
        settingsProgram2: "Prg 2",
        settingsProgram3: "Prg 3",
        advancedBtn: "Erweitert",
        workTime: "Roboterlaufzeit: ",
        unitMm: "mm",
        robotAlt: "Industrieroboter",
        program1Title: "Parameteränderung von Programm 1",
        program2Title: "Parameteränderung von Programm 2",
        program3Title: "Parameteränderung von Programm 3",
        advancedTitle: "Erweiterte Roboterparameter",
        programFieldRobotPosition: "Roboterposition [mm]:",
        programFieldRobotVelocity: "Robotergeschwindigkeit:",
        programFieldArmVelocity: "Armgeschwindigkeit:",
        programFieldArmRightPosition: "Rechte Armposition [mm]:",
        programFieldArmLeftPosition: "Linke Armposition [mm]:",
        saveSettings: "Einstellungen speichern",
        advancedManualVelocityLabel: "Robotergeschwindigkeit im Handmodus:",
        advancedFrontLimitLabel: "Minimaler Abstand von vorne:",
        advancedAlignmentDifferenceLabel: "Zulässige Ausrichtungsdifferenz:",
        advancedMinFullWashAngleLabel: "Minimaler Abstand zur vollständigen Armrotation:",
        advancedSensorArmDistanceLabel: "Abstand zwischen dem rechten Sensor und dem Arm:",
        advancedFrontCorrectionLabel: "Lenkkorrektur:",
        advancedStepsLabel: "Schrittanzahl:",
        advancedWashVelocityLabel: "Armgeschwindigkeit im Handmodus:",
        advancedWashCountTitle: "Waschanzahl",
        advancedWashStartLabel: "start:",
        advancedWashStopLabel: "stopp:",
        advancedArmDetectionTitle: "Armposition bei Objekterkennung",
        advancedArmLeftLabel: "links:",
        advancedArmRightLabel: "rechts:",
        advancedRobotSpeedTitle: "Robotergeschwindigkeit bei",
        advancedPositioningLabel: "Positionierung:",
        advancedAlignmentLabel: "Ausrichtung:",
        advancedTurningLabel: "Drehung:",
        advancedDriveHysteresisTitle: "Roboterfahr-Hysterese",
        advancedPlusLabel: "plus:",
        advancedMinusLabel: "minus:"
    },
    fr: {
        panelTitle: "Panneau de contrôle",
        systemStatusTitle: "État du système",
        systemReady: "SYSTÈME PRÊT",
        noErrors: "Aucune erreur",
        systemError: "ERREUR",
        error: "Erreur",
        workModeTitle: "Mode de travail",
        manualMode: "Mode manuel",
        automaticMode: "Mode automatique",
        batteryTitle: "État de la batterie",
        batteryState: "CHARGÉE",
        batteryInfo: "Batterie prête au travail",
        lowBattery: "Niveau de batterie faible",
        startProgramTitle: "Démarrage du programme",
        btnProgram1: "Prog 1",
        btnProgram2: "Prog 2",
        btnProgram3: "Prog 3",
        operationControlTitle: "Contrôle des opérations",
        stopBtn: "STOP",
        pauseBtn: "PAUSE",
        resetBtn: "RESET",
        waterBtn: "VIDANGE D'EAU",
        settingsTitle: "Réglages des paramètres",
        settingsProgram1: "Prog 1",
        settingsProgram2: "Prog 2",
        settingsProgram3: "Prog 3",
        advancedBtn: "Avancé",
        workTime: "Temps de travail du robot : ",
        unitMm: "mm",
        robotAlt: "Robot industriel",
        program1Title: "Modification des paramètres du programme 1",
        program2Title: "Modification des paramètres du programme 2",
        program3Title: "Modification des paramètres du programme 3",
        advancedTitle: "Paramètres avancés du robot",
        programFieldRobotPosition: "Position du robot [mm] :",
        programFieldRobotVelocity: "Vitesse du robot :",
        programFieldArmVelocity: "Vitesse du bras :",
        programFieldArmRightPosition: "Position droite du bras [mm] :",
        programFieldArmLeftPosition: "Position gauche du bras [mm] :",
        saveSettings: "Enregistrer les réglages",
        advancedManualVelocityLabel: "Vitesse du robot en mode manuel :",
        advancedFrontLimitLabel: "Distance minimale depuis l'avant :",
        advancedAlignmentDifferenceLabel: "Différence d'alignement autorisée :",
        advancedMinFullWashAngleLabel: "Distance minimale jusqu'à la rotation complète du bras :",
        advancedSensorArmDistanceLabel: "Distance entre le capteur droit et le bras :",
        advancedFrontCorrectionLabel: "Correction de braquage :",
        advancedStepsLabel: "Nombre de pas :",
        advancedWashVelocityLabel: "Vitesse du bras en mode manuel :",
        advancedWashCountTitle: "Nombre de lavages",
        advancedWashStartLabel: "début :",
        advancedWashStopLabel: "fin :",
        advancedArmDetectionTitle: "Position du bras lors de la détection d'objet",
        advancedArmLeftLabel: "gauche :",
        advancedArmRightLabel: "droite :",
        advancedRobotSpeedTitle: "Vitesse du robot lors de",
        advancedPositioningLabel: "positionnement :",
        advancedAlignmentLabel: "alignement :",
        advancedTurningLabel: "tournant :",
        advancedDriveHysteresisTitle: "Hystérésis de conduite du robot",
        advancedPlusLabel: "plus :",
        advancedMinusLabel: "moins :"
    },
    es: {
        panelTitle: "Panel de control",
        systemStatusTitle: "Estado del sistema",
        systemReady: "SISTEMA LISTO",
        noErrors: "Sin errores",
        systemError: "ERROR",
        error: "Error",
        workModeTitle: "Modo de trabajo",
        manualMode: "Modo manual",
        automaticMode: "Modo automático",
        batteryTitle: "Estado de la batería",
        batteryState: "CARGADA",
        batteryInfo: "Batería lista para trabajar",
        lowBattery: "Nivel de batería bajo",
        startProgramTitle: "Inicio del programa",
        btnProgram1: "Programa 1",
        btnProgram2: "Programa 2",
        btnProgram3: "Programa 3",
        operationControlTitle: "Control de operaciones",
        stopBtn: "STOP",
        pauseBtn: "PAUSA",
        resetBtn: "RESET",
        waterBtn: "DRENAJE DE AGUA",
        settingsTitle: "Configuración de parámetros",
        settingsProgram1: "Prog 1",
        settingsProgram2: "Prog 2",
        settingsProgram3: "Prog 3",
        advancedBtn: "Avanzado",
        workTime: "Tiempo de trabajo del robot: ",
        unitMm: "mm",
        robotAlt: "Robot industrial",
        program1Title: "Cambio de parámetros del programa 1",
        program2Title: "Cambio de parámetros del programa 2",
        program3Title: "Cambio de parámetros del programa 3",
        advancedTitle: "Parámetros avanzados del robot",
        programFieldRobotPosition: "Posición del robot [mm]:",
        programFieldRobotVelocity: "Velocidad del robot:",
        programFieldArmVelocity: "Velocidad del brazo:",
        programFieldArmRightPosition: "Posición derecha del brazo [mm]:",
        programFieldArmLeftPosition: "Posición izquierda del brazo [mm]:",
        saveSettings: "Guardar configuración",
        advancedManualVelocityLabel: "Velocidad del robot en modo manual:",
        advancedFrontLimitLabel: "Distancia mínima desde el frente:",
        advancedAlignmentDifferenceLabel: "Diferencia de alineación permitida:",
        advancedMinFullWashAngleLabel: "Distancia mínima hasta la rotación completa del brazo:",
        advancedSensorArmDistanceLabel: "Distancia entre el sensor derecho y el brazo:",
        advancedFrontCorrectionLabel: "Corrección de giro:",
        advancedStepsLabel: "Número de pasos:",
        advancedWashVelocityLabel: "Velocidad del brazo en modo manual:",
        advancedWashCountTitle: "Cantidad de lavado",
        advancedWashStartLabel: "inicio:",
        advancedWashStopLabel: "fin:",
        advancedArmDetectionTitle: "Posición del brazo durante la detección de objetos",
        advancedArmLeftLabel: "izquierda:",
        advancedArmRightLabel: "derecha:",
        advancedRobotSpeedTitle: "Velocidad del robot al",
        advancedPositioningLabel: "posicionamiento:",
        advancedAlignmentLabel: "alineación:",
        advancedTurningLabel: "girando:",
        advancedDriveHysteresisTitle: "Histéresis de conducción del robot",
        advancedPlusLabel: "más:",
        advancedMinusLabel: "menos:"
    },
    ro: {
        panelTitle: "Panou de control",
        systemStatusTitle: "Starea sistemului",
        systemReady: "SISTEM GATA",
        noErrors: "Fără erori",
        systemError: "ERORARE",
        error: "Eroare",
        workModeTitle: "Mod de operare",
        manualMode: "Mod manual",
        automaticMode: "Mod automat",
        batteryTitle: "Starea bateriei",
        batteryState: "ÎNCĂRCATĂ",
        batteryInfo: "Bateria este gata de lucru",
        lowBattery: "Nivel scăzut al bateriei",
        startProgramTitle: "Pornire program",
        btnProgram1: "Program 1",
        btnProgram2: "Program 2",
        btnProgram3: "Program 3",
        operationControlTitle: "Control operațiuni",
        stopBtn: "STOP",
        pauseBtn: "PAUZĂ",
        resetBtn: "RESET",
        waterBtn: "EVACUARE APĂ",
        settingsTitle: "Setări parametri",
        settingsProgram1: "Prog 1",
        settingsProgram2: "Prog 2",
        settingsProgram3: "Prog 3",
        advancedBtn: "Avansat",
        workTime: "Timp de lucru robot: ",
        unitMm: "mm",
        robotAlt: "Robot industrial",
        program1Title: "Schimbarea parametrilor programului 1",
        program2Title: "Schimbarea parametrilor programului 2",
        program3Title: "Schimbarea parametrilor programului 3",
        advancedTitle: "Parametri avansați ai robotului",
        programFieldRobotPosition: "Poziția robotului [mm]:",
        programFieldRobotVelocity: "Viteza robotului:",
        programFieldArmVelocity: "Viteza brațului:",
        programFieldArmRightPosition: "Poziția dreaptă a brațului [mm]:",
        programFieldArmLeftPosition: "Poziția stângă a brațului [mm]:",
        saveSettings: "Salvează setările",
        advancedManualVelocityLabel: "Viteza robotului în modul manual:",
        advancedFrontLimitLabel: "Distanța minimă din față:",
        advancedAlignmentDifferenceLabel: "Diferența permisă de aliniere:",
        advancedMinFullWashAngleLabel: "Distanța minimă până la rotația completă a brațului:",
        advancedSensorArmDistanceLabel: "Distanța dintre senzorul drept și braț:",
        advancedFrontCorrectionLabel: "Corecție de viraj:",
        advancedStepsLabel: "Număr de pași:",
        advancedWashVelocityLabel: "Viteza brațului în modul manual:",
        advancedWashCountTitle: "Număr de spălări",
        advancedWashStartLabel: "start:",
        advancedWashStopLabel: "stop:",
        advancedArmDetectionTitle: "Poziția brațului în timpul detectării obiectelor",
        advancedArmLeftLabel: "stânga:",
        advancedArmRightLabel: "dreapta:",
        advancedRobotSpeedTitle: "Viteza robotului la",
        advancedPositioningLabel: "poziționare:",
        advancedAlignmentLabel: "aliniere:",
        advancedTurningLabel: "întoarcere:",
        advancedDriveHysteresisTitle: "Histereză de conducere a robotului",
        advancedPlusLabel: "plus:",
        advancedMinusLabel: "minus:"
    },
    bg: {
        panelTitle: "Контролен панел",
        systemStatusTitle: "Състояние на системата",
        systemReady: "СИСТЕМАТА Е ГОТОВА",
        noErrors: "Няма грешки",
        systemError: "ГРЕШКА",
        error: "Грешка",
        workModeTitle: "Режим на работа",
        manualMode: "Ръчен режим",
        automaticMode: "Автоматичен режим",
        batteryTitle: "Състояние на батерията",
        batteryState: "ЗАРЕДЕНА",
        batteryInfo: "Батерията е готова за работа",
        lowBattery: "Ниско ниво на батерията",
        startProgramTitle: "Стартиране на програма",
        btnProgram1: "Програма 1",
        btnProgram2: "Програма 2",
        btnProgram3: "Програма 3",
        operationControlTitle: "Контрол на операциите",
        stopBtn: "СТОП",
        pauseBtn: "ПАУЗА",
        resetBtn: "НУЛИРАНЕ",
        waterBtn: "ИЗТОЧВАНЕ НА ВОДА",
        settingsTitle: "Настройки на параметри",
        settingsProgram1: "Прог 1",
        settingsProgram2: "Прог 2",
        settingsProgram3: "Прог 3",
        advancedBtn: "Разширени",
        workTime: "Работно време на робота: ",
        unitMm: "мм",
        robotAlt: "Индустриален робот",
        program1Title: "Промяна на параметрите на програма 1",
        program2Title: "Промяна на параметрите на програма 2",
        program3Title: "Промяна на параметрите на програма 3",
        advancedTitle: "Разширени параметри на робота",
        programFieldRobotPosition: "Позиция на робота [mm]:",
        programFieldRobotVelocity: "Скорост на робота:",
        programFieldArmVelocity: "Скорост на ръката:",
        programFieldArmRightPosition: "Дясна позиция на ръката [mm]:",
        programFieldArmLeftPosition: "Лява позиция на ръката [mm]:",
        saveSettings: "Запазване на настройките",
        advancedManualVelocityLabel: "Скорост на робота в ръчен режим:",
        advancedFrontLimitLabel: "Минимално разстояние отпред:",
        advancedAlignmentDifferenceLabel: "Допустима разлика при подравняване:",
        advancedMinFullWashAngleLabel: "Минимално разстояние до пълния завой на ръката:",
        advancedSensorArmDistanceLabel: "Разстояние между десния сензор и ръката:",
        advancedFrontCorrectionLabel: "Корекция на усукване:",
        advancedStepsLabel: "Брой стъпки:",
        advancedWashVelocityLabel: "Скорост на ръката в ръчен режим:",
        advancedWashCountTitle: "Брой измивания",
        advancedWashStartLabel: "начало:",
        advancedWashStopLabel: "край:",
        advancedArmDetectionTitle: "Позиция на ръката при откриване на обект",
        advancedArmLeftLabel: "ляво:",
        advancedArmRightLabel: "дясно:",
        advancedRobotSpeedTitle: "Скорост на робота при",
        advancedPositioningLabel: "позициониране:",
        advancedAlignmentLabel: "подравняване:",
        advancedTurningLabel: "завъртане:",
        advancedDriveHysteresisTitle: "Хистерезис на движение на робота",
        advancedPlusLabel: "плюс:",
        advancedMinusLabel: "минус:"
    },
    hu: {
        panelTitle: "Vezérlőpult",
        systemStatusTitle: "Rendszerállapot",
        systemReady: "RENDSZER KÉSZ",
        noErrors: "Nincsenek hibák",
        systemError: "HIBA",
        error: "Hiba",
        workModeTitle: "Üzemmód",
        manualMode: "Kézi mód",
        automaticMode: "Automatikus mód",
        batteryTitle: "Akkumulátor állapota",
        batteryState: "FELTÖLTVE",
        batteryInfo: "Az akkumulátor munkára kész",
        lowBattery: "Alacsony akkumulátorszint",
        startProgramTitle: "Program indítása",
        btnProgram1: "Program 1",
        btnProgram2: "Program 2",
        btnProgram3: "Program 3",
        operationControlTitle: "Műveletvezérlés",
        stopBtn: "STOP",
        pauseBtn: "SZÜNET",
        resetBtn: "RESET",
        waterBtn: "VÍZLEERESZTÉS",
        settingsTitle: "Paraméterbeállítások",
        settingsProgram1: "Prog 1",
        settingsProgram2: "Prog 2",
        settingsProgram3: "Prog 3",
        advancedBtn: "Haladó",
        workTime: "Robot munkaidő: ",
        unitMm: "mm",
        robotAlt: "Ipari robot",
        program1Title: "Program 1 paraméterváltoztatása",
        program2Title: "Program 2 paraméterváltoztatása",
        program3Title: "Program 3 paraméterváltoztatása",
        advancedTitle: "Robot speciális paraméterei",
        programFieldRobotPosition: "Robot helyzete [mm]:",
        programFieldRobotVelocity: "Robot sebessége:",
        programFieldArmVelocity: "Kar sebessége:",
        programFieldArmRightPosition: "Jobb kar pozíciója [mm]:",
        programFieldArmLeftPosition: "Bal kar pozíciója [mm]:",
        saveSettings: "Beállítások mentése",
        advancedManualVelocityLabel: "Robot sebessége kézi üzemmódban:",
        advancedFrontLimitLabel: "Minimális távolság elöl:",
        advancedAlignmentDifferenceLabel: "Engedélyezett igazítási eltérés:",
        advancedMinFullWashAngleLabel: "Minimális távolság a kar teljes forgatásáig:",
        advancedSensorArmDistanceLabel: "Távolság a jobb érzékelő és a kar között:",
        advancedFrontCorrectionLabel: "Kanyarodási korrekció:",
        advancedStepsLabel: "Lépések száma:",
        advancedWashVelocityLabel: "Kar sebessége kézi üzemmódban:",
        advancedWashCountTitle: "Mosások száma",
        advancedWashStartLabel: "start:",
        advancedWashStopLabel: "stop:",
        advancedArmDetectionTitle: "A kar pozíciója tárgyfelismerés közben",
        advancedArmLeftLabel: "bal:",
        advancedArmRightLabel: "jobb:",
        advancedRobotSpeedTitle: "Robot sebessége",
        advancedPositioningLabel: "pozicionálás:",
        advancedAlignmentLabel: "igazítás:",
        advancedTurningLabel: "fordulás:",
        advancedDriveHysteresisTitle: "Robot meghajtás hiszterézis",
        advancedPlusLabel: "plusz:",
        advancedMinusLabel: "mínusz:"
    }
};
const redDot = document.querySelector('#redDot')
const yellowDot = document.querySelector('#yellowDot')
const greenDot = document.querySelector('#greenDot')
const errorDescription = document.querySelector('#error-description')
const noErrors = document.querySelector('#noErrors')
const batteryState = document.querySelector('#batteryState')
const batteryInfo = document.querySelector('#batteryInfo')
const batteryIcon = document.querySelector('#batteryIcon')
const manualMode = document.querySelector('#manualMode')
const pauseBtn = document.querySelector('#pauseBtn')
const autoBtns = document.querySelector('#auto-btns')
const autoBtn1 = document.querySelector('#auto-btn-1')
const autoBtn2 = document.querySelector('#auto-btn-2')
const autoBtn3 = document.querySelector('#auto-btn-3')
const configButtons = document.querySelectorAll(".config-btn");
const settingsPrograms = document.querySelectorAll(".settings-programs");
const closeButtons = document.querySelectorAll(".btn-popup");
const leftDistance = document.querySelector('#left-distance .distance-value')
const frontDistance = document.querySelector('#front-distance .distance-value')
const rightTopDistance = document.querySelector('#right-top-distance .distance-value')
const rightBottomDistance = document.querySelector('#right-bottom-distance .distance-value')
const workTimeText = document.querySelector('#workTimeText')
const workTimeHours = document.querySelector('#workTimeHours')
const workTimeMinutes    = document.querySelector('#workTimeMinutes')
const softwareVersion = document.querySelector('#softwareVersion')

//connection with PLC //
$(document).ready(function(){
    $.ajaxSetup({ cache: false });

    loadInitialVersion()
    initLanguageSwitcher();

    $('#stopBtn').click(function() {
        stopRobot()
    })
    $('#pauseBtn').click(function() {
        updateData().then(variables=> {
            if (variables[9] == 1) {
                pauseRobot(variables)
            }
        })
    })
    $('#resetBtn').click(function() {
        resetRobot()
    })
    $('#drainBtn').on('mousedown', function() {
        drainWater();
    });
    $('#drainBtn').on('touchstart', function() {
        drainWater();
    });
    $('#drainBtn').on('mouseup', function() {
        stopDrainWater();
    });
    $('#drainBtn').on('touchend', function() {
        stopDrainWater();
    });
    $('#auto-btns').click(function(e) {
        autoPrograms(e)
    })
    $("#settings-program-form1").submit(function(event) {
        event.preventDefault()
        submitForm(1)
    });
    $("#settings-program-form2").submit(function(event) {
        event.preventDefault()
        submitForm(2)
    });
    $("#settings-program-form3").submit(function(event) {
        event.preventDefault()
        submitForm(3)
    });
    $("#settings-program-form4").submit(function(event) {
        event.preventDefault()
        submitRobotForm()
    });
})

function updateData() {
    return $.get("IOVariablesUpdate.htm").then(result => {
        const variables = parsePLCVariables(result)
        error(variables)
        lowVoltageBattery(variables)
        chosenProgram(variables)
        lights(variables)
        updateWorkMode(variables)
        positionRobot(variables)
        return variables;
    })
}
function parsePLCVariables(result) {
    return result
        .split(/\r?\n/)
        .map(line => line.trim())
        .filter(line => line !== '')
        .map(line => {
            const match = line.match(/(-?\d+(?:\.\d+)?)/)
            if (match) {
                return match[1]
            }

            return line.replace(/^<!--.*?-->/, '').trim()
        })
}

function lowVoltageBattery(variables) {
    if (!batteryState || !batteryInfo) {
        return
    }
    const batteryTile = document.querySelector('.battery-display')
    const lowVoltage = variables[7]

    if (lowVoltage === 1) {
        const lang = document.documentElement.lang || 'pl'
        const dictionary = translations[lang] || translations.pl
        batteryState.textContent = dictionary.lowBattery || 'Niski poziom baterii'
        batteryState.style.color = '#d92323'
        batteryInfo.textContent = ''
        if (batteryTile) {
            batteryTile.classList.add('battery-display-error', 'battery-low')
            batteryTile.classList.remove('battery-full')
        }
        if (batteryIcon) {
            batteryIcon.src = './img/battery-quarter.svg'
            batteryIcon.alt = ''
        }
    } else {
        const lang = document.documentElement.lang || 'pl'
        const dictionary = translations[lang] || translations.pl
        batteryState.textContent = dictionary.batteryState
        batteryState.style.color = ''
        batteryInfo.textContent = dictionary.batteryInfo
        if (batteryTile) {
            batteryTile.classList.remove('battery-display-error', 'battery-low')
            batteryTile.classList.add('battery-full')
        }
        if (batteryIcon) {
            batteryIcon.src = ''
            batteryIcon.alt = ''
        }
    }
}
// added styles for auto program buttons based on PLC variables
function chosenProgram(variables) {
    if (variables[10] == 1) {
        autoBtn1.classList.add('active')
        autoBtn2.classList.remove('active')
        autoBtn3.classList.remove('active')
    } else if (variables[10] == 2) {
        autoBtn1.classList.remove('active')
        autoBtn2.classList.add('active')
        autoBtn3.classList.remove('active')
    } else if (variables[10] == 3) {
        autoBtn1.classList.remove('active')
        autoBtn2.classList.remove('active')
        autoBtn3.classList.add('active')
    } else {
        autoBtn1.classList.remove('active')
        autoBtn2.classList.remove('active')
        autoBtn3.classList.remove('active')
    }
}

// function for change lights on the panel based on PLC variables
function lights(variables) {    
    if(variables[0] == 1) {
        redDot.classList.add('active')
    } else {
        redDot.classList.remove('active')
    }
    if(variables[1] == 1) {
        yellowDot.classList.add('active')
    } else {
        yellowDot.classList.remove('active')
    }
    if(variables[2] == 1) {
        greenDot.classList.add('active')
    } else {
        greenDot.classList.remove('active')
    }
}
// parth of code for change language on the panel
function setText(id, value) {
    const labelMap = {
        stopBtn: 'stopBtnLabel',
        pauseBtn: 'pauseBtnLabel',
        resetBtn: 'resetBtnLabel',
        waterBtn: 'waterBtnLabel'
    };

    const element = document.getElementById(labelMap[id] || id);
    if (element) {
        element.textContent = value;
    }
}
function changeLanguage(lang) {
    const dictionary = translations[lang] || translations.pl;

    Object.entries(dictionary).forEach(([key, value]) => {
        if (key === "workTime") {
            if (workTimeText) {
                workTimeText.textContent = value;
            }
            return;
        }
        if (key === "unitMm") {
            document.querySelectorAll(".unitMm").forEach((element) => {
                element.textContent = value;
            });
            return;
        }
        if (key === "robotAlt") {
            const robotImage = document.getElementById("robotImage");
            if (robotImage) {
                robotImage.alt = value;
            }
            return;
        }
        setText(key, value);
    });

    document.querySelectorAll("[data-translate-key]").forEach((element) => {
        const key = element.dataset.translateKey;
        if (dictionary[key]) {
            element.textContent = dictionary[key];
        }
    });

    document.documentElement.lang = lang;

    const languageSelect = document.getElementById("languageSelect");
    const selectedLanguageLabel = document.getElementById("selectedLanguageLabel");
    const selectedLanguageShort = document.getElementById("selectedLanguageShort");
    const selectedOption = document.querySelector(`.language-option[data-lang="${lang}"]`);

    if (languageSelect) {
        languageSelect.value = lang;
    }

    if (selectedOption) {
        if (selectedLanguageLabel) {
            selectedLanguageLabel.textContent = selectedOption.textContent;
        }
        if (selectedLanguageShort) {
            selectedLanguageShort.textContent = selectedOption.dataset.short;
        }
    }

    document.querySelectorAll(".language-option").forEach((option) => {
        option.classList.toggle("active", option.dataset.lang === lang);
    });
}

function initLanguageSwitcher(variables) {
    const languageSelect = document.getElementById("languageSelect");
    const languageSwitcher = document.querySelector(".language-switcher");
    const languageButton = document.getElementById("languageButton");
    const languageOptions = document.querySelectorAll(".language-option");

    if (!languageSelect || !languageSwitcher || !languageButton) {
        return;
    }

    const closeMenu = () => {
        languageSwitcher.classList.remove("is-open");
        languageButton.setAttribute("aria-expanded", "false");
    };

    const openMenu = () => {
        languageSwitcher.classList.add("is-open");
        languageButton.setAttribute("aria-expanded", "true");
    };

    const toggleMenu = () => {
        if (languageSwitcher.classList.contains("is-open")) {
            closeMenu();
        } else {
            openMenu();
        }
    };

    $.get("IOVariables.htm")
        .then(result => {
            const variables = parsePLCVariables(result);
            const plc_lang = variables[44];
            const lang = langValue[Number(plc_lang)] || 'pl';
            changeLanguage(lang);
        })
        .fail((request, textStatus, errorThrown) => {
            console.error("Could not load the saved language; using Polish.", errorThrown || textStatus);
            changeLanguage("pl");
        })
        .always(() => {
            document.body.classList.remove("language-loading");
            document.body.setAttribute("aria-busy", "false");
            setInterval(updateData, 500);
        });

    languageButton.addEventListener("click", (event) => {
        event.stopPropagation();
        toggleMenu();
    });

    languageOptions.forEach((option) => {
        option.addEventListener("click", (event) => {
            event.stopPropagation();

            const lang = option.dataset.lang;

            languageSelect.value = lang;

            if (lang === "pl") {
                languageIndex = 0;
            } else if (lang === "en") {
                languageIndex = 1;
            } else if (lang === "de") {
                languageIndex = 2;
            } else if (lang === "fr") {
                languageIndex = 3;
            } else if (lang === "es") {
                languageIndex = 4;
            } else if (lang === "ro") {
                languageIndex = 5;
            } else if (lang === "bg") {
                languageIndex = 6;
            } else if (lang === "hu") {
                languageIndex = 7;
            }

            const url = 'IOVariables.htm';
            const sdata = '"dbSettings".language' + '=' + languageIndex;
            $.post(url,sdata);

            changeLanguage(lang);
            closeMenu();
        });
    });

    document.addEventListener("click", (event) => {
        if (!languageSwitcher.contains(event.target)) {
            closeMenu();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });
}
// function for change error description on the panel based on PLC variables
const errorDescriptionArray_pl = ['Awaryjne zatrzymanie',
                                'Niskie napięcie akumulatora',
                                'Przedni prawy czujnik poza zakresem',
                                'Zbyt mały dystans przed robotem',
                                'Zbyt mały dystans po prawej stronie robota',
                                'Błąd silnika prawego koła',
                                'Błąd silnika lewego koła',
                                'Błąd silnika ramienia'
]

const errorDescriptionArray_en = ['Emergency stop',
                                'Low battery voltage',
                                'Front right sensor out of range',
                                'Too small distance in front of the robot',
                                'Too small distance on the right side of the robot',
                                'Right wheel motor error',
                                'Left wheel motor error',
                                'Arm motor error'
]

const errorDescriptionArray_de = ['Not-Aus',
                                'Niedrige Batteriespannung',
                                'Front rechter Sensor ausserhalb des Bereichs',
                                'Zu geringer Abstand vor dem Roboter',
                                'Zu geringer Abstand auf der rechten Seite des Roboters',
                                'Fehler des rechten Radmotors',
                                'Fehler des linken Radmotors',
                                'Fehler des Arm-Motors'
]

const errorDescriptionArray_fr = ['Arrêt d\'urgence',
                                'Basse tension de batterie',
                                'Capteur avant droit hors de portée',
                                'Distance trop courte devant le robot',
                                'Distance trop courte à droite du robot',
                                'Défaillance du moteur de la roue droite',
                                'Défaillance du moteur de la roue gauche',
                                'Défaillance du moteur du bras'
]

const errorDescriptionArray_es = ['Parada de emergencia',
                                'Bajo voltaje de la batería',
                                'Sensor delantero derecho fuera de rango',
                                'Distancia demasiado corta delante del robot',
                                'Distancia demasiado corta a la derecha del robot',
                                'Error del motor de la rueda derecha',
                                'Error del motor de la rueda izquierda',
                                'Error del motor del brazo'
]

const errorDescriptionArray_ro = ['Oprire de urgență',
                                'Tensiune scăzută a bateriei',
                                'Senzor frontal drept în afara domeniului',
                                'Distanță prea mică în fața robotului',
                                'Distanță prea mică în partea dreaptă a robotului',
                                'Eroare a motorului roții drepte',
                                'Eroare a motorului roții stângi',
                                'Eroare a motorului brațului'
]

const errorDescriptionArray_bg = ['Аварийно спиране',
                                'Ниско напрежение на батерията',
                                'Преден десен сензор извън обхвата',
                                'Твърде малко разстояние пред робота',
                                'Твърде малко разстояние вдясно от робота',
                                'Грешка на двигателя на дясното колело',
                                'Грешка на двигателя на лявото колело',
                                'Грешка на двигателя на ръката'
]

const errorDescriptionArray_hu = ['Vészleállítás',
                                'Alacsony akkumulátorfeszültség',
                                'A jobb elülső érzékelő a tartományon kívül van',
                                'Túl kicsi távolság a robot előtt',
                                'Túl kicsi távolság a robot jobb oldalán',
                                'A jobb kerékmotor hiba',
                                'A bal kerékmotor hiba',
                                'A kar motorjának hibája'
]

function error(variables) {
    const statusBadge = document.querySelector('.status-badge')
    const statusIcon = document.querySelector('#statusIcon')
    const lang = document.documentElement.lang || 'pl'
    const dictionary = translations[lang] || translations.pl

    if (variables[7] == 100) {
        errorDescription.textContent = dictionary.systemReady || 'SYSTEM GOTOWY'
        noErrors.textContent = dictionary.noErrors || 'Brak błędów'
        errorDescription.style.color = ''
        noErrors.style.color = ''
        errorDescription.classList.remove('error-text')
        noErrors.classList.remove('error-text')
        if (statusBadge) {
            statusBadge.classList.remove('status-badge-error')
        }
        if (statusIcon) {
            statusIcon.src = './img/check.svg'
            statusIcon.alt = 'Status OK'
        }
    } else {
        errorDescription.textContent = dictionary.systemError || 'BŁĄD'
        noErrors.textContent = dictionary.error || 'Błąd'
        errorDescription.style.color = '#d92323'
        noErrors.style.color = '#d92323'
        errorDescription.classList.add('error-text')
        noErrors.classList.add('error-text')
        if (statusBadge) {
            statusBadge.classList.add('status-badge-error')
        }
        if (statusIcon) {
            statusIcon.src = './img/circle-xmark.svg'
            statusIcon.alt = 'Status error'
        }

        let item = parseInt(variables[7])
        let array = errorDescriptionArray_pl
        if (lang === 'en') {
            array = errorDescriptionArray_en
        } else if (lang === 'de') {
            array = errorDescriptionArray_de
        } else if (lang === 'fr') {
            array = errorDescriptionArray_fr
        } else if (lang === 'es') {
            array = errorDescriptionArray_es
        } else if (lang === 'ro') {
            array = errorDescriptionArray_ro
        } else if (lang === 'bg') {
            array = errorDescriptionArray_bg
        } else if (lang === 'hu') {
            array = errorDescriptionArray_hu
        }

        noErrors.textContent = array[item]
    }
}
// function for change work mode on the panel based on PLC variables
function updateWorkMode(variables) {
    if (!manualMode) {
        return
    }
    const modeOn = variables[9]
    const lang = document.documentElement.lang || 'pl'
    const dictionary = translations[lang] || translations.pl
    const modeText = modeOn == 1
        ? (dictionary.automaticMode || 'Tryb Automatyczny')
        : (dictionary.manualMode || 'Tryb Manualny')

    manualMode.textContent = modeText
}
// function for showing version of program
function formatSoftwareVersion(value) {
    const digits = String(value).split('')
        return `V${digits[0]}.${digits[1]}.${digits[2]}`
}
function loadInitialVersion() {
    return $.get("IOVariables.htm")
        .then(result => {
            const variables = parsePLCVariables(result)
            const rawVersion = variables[43]
            const minutes = variables[42]
            const hours = variables[41]
            softwareVersion.textContent = formatSoftwareVersion(rawVersion)
            workTimeHours.textContent = hours
            workTimeMinutes.textContent = minutes
        })
}
// function for send PLC variable to start auto program based on button click
function autoPrograms(e) {
    if (e.target == autoBtn1) {
        const url = 'IOVariables.htm';
        const sdata = '"virtualPilot".swProgram1' + '=' + 1;
        $.post(url,sdata);
        autoBtns.style.pointerEvents = 'none'
    }
    if (e.target == autoBtn2) {
        const url = 'IOVariables.htm';
        const sdata = '"virtualPilot".swProgram2' + '=' + 1;
        $.post(url,sdata);
        autoBtns.style.pointerEvents = 'none'
    }
    if (e.target == autoBtn3) {
        const url = 'IOVariables.htm';
        const sdata = '"virtualPilot".swProgram3' + '=' + 1;
        $.post(url,sdata);
        autoBtns.style.pointerEvents = 'none'
    }
} 
// functions STOP, PAUSE, RESET, DRAIN WATER for send PLC variable based on button click
function stopRobot() {
    const url = 'IOVariables.htm'; 
    let postData = [];
    postData.push(escape('"virtualPilot".swEStop') + '=' + 1)
    const sdata = postData.join('&');
    $.post(url,sdata);
    autoBtns.style.pointerEvents = 'auto'
    let postDataAuto = [];
    postDataAuto.push(escape('"virtualPilot".swProgram1') + '=' + 0)
    postDataAuto.push(escape('"virtualPilot".swProgram2') + '=' + 0)
    postDataAuto.push(escape('"virtualPilot".swProgram3') + '=' + 0)
    const sdataAuto = postDataAuto.join('&');
    $.post(url,sdataAuto);
}
function pauseRobot(vars) {
    const url = 'IOVariables.htm'; 
    let postData = [];
    if (vars[8] == 1) {
        // update style for pauze 
        pauseBtn.classList.add('pause')
        pauseBtn.classList.remove('wait') 
        pauseBtn.classList.remove('continue') 
        pauseBtn.textContent = 'Pauza'
        postData.push(escape('"virtualPilot".swStop') + '=' + 0)
        clickedPauseBtn = 0
    } else {
        // update style for wait 
        pauseBtn.classList.add('wait') 
        pauseBtn.classList.remove('continue') 
        pauseBtn.classList.remove('pause')
        pauseBtn.textContent = 'Czekaj'
        clickedPauseBtn = 1
        postData.push(escape('"virtualPilot".swStop') + '=' + 1)
    }
    const sdata = postData.join('&');
    $.post(url,sdata);
}
function resetRobot() {
    const url = 'IOVariables.htm'; 
    let postData = [];
    postData.push(escape('"virtualPilot".swInit') + '=' + 1)
    // TODO: set to 0 after response
    const sdata = postData.join('&');
    $.post(url,sdata);
}
function drainWater() {
    const url = 'IOVariables.htm'; 
    let postData = [];
    postData.push(escape('"virtualPilot".swDrainWater') + '=' + 1)
    const sdata = postData.join('&');
    $.post(url,sdata);
}
function stopDrainWater() {
    const url = 'IOVariables.htm'; 
    let postData = [];
    postData.push(escape('"virtualPilot".swDrainWater') + '=' + 0)
    const sdata = postData.join('&');
    $.post(url,sdata);
}

// functions for open and close settings windows based on button click
function closeAllWindows() {
    settingsPrograms.forEach(window => {
        window.classList.remove("active-program");
    });
    configButtons.forEach(btn => {
        btn.classList.remove("active");
    });
}

function closeSettingsRobot() {
    closeAllWindows();
}

function centerWindow(windowBox) {
    windowBox.style.left = "50%";
    windowBox.style.top = "50%";
    windowBox.style.transform = "translate(-50%, -50%) scale(1)";
}

configButtons.forEach((button,index)=>{
    button.addEventListener("click",()=>{
        readIOVariablesForSettingsForm(index + 1);
        const popup = settingsPrograms[index];
        if(popup.classList.contains("active-program")){
            closeAllWindows();
            return;
        }

        closeAllWindows();
        requestAnimationFrame(() => {
            popup.classList.add("active-program");
            button.classList.add("active");
            centerWindow(popup);
        });
    });
});

// programNumber 1, 2, 3, is for settings
// prgoramNumber 4 is for advanced settings
function readIOVariablesForSettingsForm(programNumber) {
    const url = 'IOVariables.htm';
    $.get(url, function(data) {
        const variables = parsePLCVariables(data);

        if (programNumber >= 1 && programNumber <= 3) {
            const baseIndex = 9 + (programNumber - 1) * 5;
            const fieldIds = [
                `#param${programNumber}-1`,
                `#param${programNumber}-2`,
                `#param${programNumber}-3`,
                `#param${programNumber}-4`,
                `#param${programNumber}-5`
            ];

            fieldIds.forEach((selector, index) => {
                const value = variables[baseIndex + index];
                if (value !== undefined) {
                    $(selector).val(value);
                }
            });
        }

        if (programNumber === 4) {
            const advancedFieldMap = [
                ['#param-robot-1', 24],
                ['#param-robot-2', 25],
                ['#param-robot-3', 26],
                ['#param-robot-4', 27],
                ['#param-robot-5', 28],
                ['#param-robot-6', 29],
                ['#param-robot-7', 30],
                ['#param-robot-8', 31],
                ['#param-robot-9', 32],
                ['#param-robot-10', 33],
                ['#param-robot-11', 34],
                ['#param-robot-12', 35],
                ['#param-robot-13', 36],
                ['#param-robot-14', 37],
                ['#param-robot-15', 38],
                ['#param-robot-16', 39],
                ['#param-robot-17', 40]
            ];

            advancedFieldMap.forEach(([selector, index]) => {
                const value = variables[index];
                if (value !== undefined) {
                    $(selector).val(value);
                }
            });
        }
    });
}

closeButtons.forEach(button=>{
    button.addEventListener("click",()=>{
        closeAllWindows();
    });
});

settingsPrograms.forEach(windowBox=>{
    const header = windowBox.querySelector(".title-popup");
    let isDragging = false;
    let offsetX = 0;
    let offsetY = 0;

    header.style.cursor = "grab";

    header.addEventListener("mousedown",(e)=>{
        e.preventDefault();
        const rect = windowBox.getBoundingClientRect();
        const currentLeft = rect.left;
        const currentTop = rect.top;

        windowBox.style.left = `${currentLeft}px`;
        windowBox.style.top = `${currentTop}px`;
        windowBox.style.transform = "none";

        offsetX = e.clientX - currentLeft;
        offsetY = e.clientY - currentTop;
        isDragging = true;
        header.style.cursor = "grabbing";
        windowBox.style.transition = "none";
    });

    document.addEventListener("mouseup",()=>{
        isDragging = false;
        header.style.cursor = "grab";
        windowBox.style.transition = "opacity 0.25s ease, visibility 0.25s ease, transform 0.25s ease";
    });

    document.addEventListener("mousemove",(e)=>{
        if(!isDragging) return;
        e.preventDefault();

        const nextLeft = e.clientX - offsetX;
        const nextTop = e.clientY - offsetY;
        const maxLeft = window.innerWidth - windowBox.offsetWidth - 12;
        const maxTop = window.innerHeight - windowBox.offsetHeight - 12;

        windowBox.style.left = `${Math.max(12, Math.min(maxLeft, nextLeft))}px`;
        windowBox.style.top = `${Math.max(12, Math.min(maxTop, nextTop))}px`;
    });
});

window.addEventListener("resize", () => {
    settingsPrograms.forEach(windowBox => {
        if (windowBox.classList.contains("active-program")) {
            centerWindow(windowBox);
        }
    });
});

// functions for send PLC variables based on settings form submit
function submitForm(numOfProgram) {
    let paramString = '#param' + numOfProgram
    const param1Val = $(paramString +'-1').val();
    const param2Val = $(paramString +'-2').val();
    const param3Val = $(paramString +'-3').val();
    const param4Val = $(paramString +'-4').val();
    const param5Val = $(paramString +'-5').val();

    let postData = [];
    let settingsName = '"dbSettings".settingProgam' + numOfProgram
    postData.push(escape(settingsName + '.setRightDistance') + '=' + param1Val);
    postData.push(escape(settingsName + '.setVelocity') + '=' + param2Val);
    postData.push(escape(settingsName + '.setWashVelocity') + '=' + param3Val);
    postData.push(escape(settingsName + '.setWashRightPosition') + '=' + param4Val);
    postData.push(escape(settingsName + '.setWashLeftPosition') + '=' + param5Val); 

    const url = 'IOVariables.htm'; 
    const sdata = postData.join('&');
    $.post(url,sdata);
    closeSettingsRobot();
}
function submitRobotForm() {
    let paramString = '#param-robot-'
    const param1Val = $(paramString +'1').val();
    const param2Val = $(paramString +'2').val();
    const param3Val = $(paramString +'3').val();
    const param4Val = $(paramString +'4').val();
    const param5Val = $(paramString +'5').val();
    const param6Val = $(paramString +'6').val();
    const param7Val = $(paramString +'7').val();
    const param8Val = $(paramString +'8').val();
    const param9Val = $(paramString +'9').val();
    const param10Val = $(paramString +'10').val();
    const param11Val = $(paramString +'11').val();
    const param12Val = $(paramString +'12').val();
    const param13Val = $(paramString +'13').val();
    const param14Val = $(paramString +'14').val();
    const param15Val = $(paramString +'15').val();
    const param16Val = $(paramString +'16').val();
    const param17Val = $(paramString +'17').val();

    let postData = [];
    let settingsName = '"dbSettings"'
    postData.push(escape(settingsName + '.setManualVelocity') + '=' + param1Val);
    postData.push(escape(settingsName + '.frontLimitToSetRobot') + '=' + param2Val);
    postData.push(escape(settingsName + '.diffDistanceToAllign') + '=' + param3Val); 
    postData.push(escape(settingsName + '.minDistanceToFullWashAngle') + '=' + param4Val); 
    postData.push(escape(settingsName + '.distanceToResetSWLimitOfWM') + '=' + param5Val); 
    postData.push(escape(settingsName + '.correctFrontDistance') + '=' + param6Val); 
    postData.push(escape(settingsName + '.maxRobotSteps') + '=' + param7Val); 
    postData.push(escape(settingsName + '.setManualWashVelocity') + '=' + param8Val); 
    postData.push(escape(settingsName + '.numWashesBeforeStart') + '=' + param9Val);
    postData.push(escape(settingsName + '.numWashesAtTheEnd') + '=' + param10Val);
    postData.push(escape(settingsName + '.leftSWLimit') + '=' + param11Val); 
    postData.push(escape(settingsName + '.rightSWLimit') + '=' + param12Val); 
    postData.push(escape(settingsName + '.setRobotVelocity') + '=' + param13Val); 
    postData.push(escape(settingsName + '.allignVelocity') + '=' + param14Val); 
    postData.push(escape(settingsName + '.maxRightDistanceToCorrecRobotDriving') + '=' + param15Val); 
    postData.push(escape(settingsName + '.minRightDistanceToCorrecRobotDriving') + '=' + param16Val); 
    postData.push(escape(settingsName + '.turningVelocity') + '=' + param17Val); 

    const url = 'IOVariables.htm'; 
    const sdata = postData.join('&');
    $.post(url,sdata);
    closeSettingsRobot()
}

// function for change distance values on the panel based on PLC variables  
function positionRobot(variables) {
    leftDistance.textContent = variables[3]
    frontDistance.textContent = variables[4]
    rightTopDistance.textContent = variables[5]
    rightBottomDistance.textContent = variables[6]
}