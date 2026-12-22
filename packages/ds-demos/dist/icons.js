// ../dashboard/dist/chunk-EQWMO4WJ.js
import { jsx } from "react/jsx-runtime";
function strokeWidthFor(size) {
  const screenPx = Math.max(1, size * 1.25 / 14);
  return screenPx * 16 / size;
}
var CHEVRON_STROKE_PX = { 12: 1.25, 14: 1.43 };
var MEDIUM_CHEVRON = /^chevron-[a-z-]+-medium$/;
function chevronStrokeWidthFor(size) {
  const screenPx = Math.max(1, size <= 12 ? size * CHEVRON_STROKE_PX[12] / 12 : size * CHEVRON_STROKE_PX[14] / 14);
  return screenPx * 16 / size;
}
function build(iconSet, iconName, viewBox, fill, body) {
  const Icon = (({ size = 16, children: _children, ...props }) => /* @__PURE__ */ jsx(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      width: size,
      height: size,
      viewBox,
      fill,
      strokeWidth: iconSet === "fill" ? void 0 : MEDIUM_CHEVRON.test(iconName) ? chevronStrokeWidthFor(size) : strokeWidthFor(size),
      "aria-hidden": props["aria-label"] ? void 0 : true,
      focusable: "false",
      ...props,
      dangerouslySetInnerHTML: { __html: body }
    }
  ));
  Icon.displayName = iconName;
  Icon.iconName = iconName;
  Icon.iconSet = iconSet;
  return Icon;
}
function createStrokeIcon(name, viewBox, fill, body) {
  return build("stroke", name, viewBox, fill, body);
}
function createFillIcon(name, viewBox, fill, body) {
  return build("fill", name, viewBox, fill, body);
}
function createLogoIcon(name, viewBox, fill, body) {
  return build("logo", name, viewBox, fill, body);
}

// ../dashboard/dist/chunk-PZ5AY32C.js
var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// ../dashboard/dist/chunk-O5BHRRCO.js
var icons_exports = {};
__export(icons_exports, {
  Account: () => Account,
  Add: () => Add,
  Agent: () => Agent,
  AgentCircle: () => AgentCircle,
  AgentLock: () => AgentLock,
  AgentSquare: () => AgentSquare,
  Agents: () => Agents,
  AgentsSwarm: () => AgentsSwarm,
  AlarmClock: () => AlarmClock,
  AlarmClockFill: () => AlarmClockFill,
  Archive: () => Archive,
  ArmyBase: () => ArmyBase,
  ArrowBlockDown: () => ArrowBlockDown,
  ArrowBlockDownFill: () => ArrowBlockDownFill,
  ArrowBlockLeft: () => ArrowBlockLeft,
  ArrowBlockLeftFill: () => ArrowBlockLeftFill,
  ArrowBlockLineDown: () => ArrowBlockLineDown,
  ArrowBlockLineDownFill: () => ArrowBlockLineDownFill,
  ArrowBlockLineLeft: () => ArrowBlockLineLeft,
  ArrowBlockLineLeftFill: () => ArrowBlockLineLeftFill,
  ArrowBlockLineRight: () => ArrowBlockLineRight,
  ArrowBlockLineRightFill: () => ArrowBlockLineRightFill,
  ArrowBlockLineUp: () => ArrowBlockLineUp,
  ArrowBlockLineUpFill: () => ArrowBlockLineUpFill,
  ArrowBlockRight: () => ArrowBlockRight,
  ArrowBlockRightFill: () => ArrowBlockRightFill,
  ArrowBlockUp: () => ArrowBlockUp,
  ArrowBlockUpFill: () => ArrowBlockUpFill,
  ArrowBracketFromDown: () => ArrowBracketFromDown,
  ArrowBracketFromLeft: () => ArrowBracketFromLeft,
  ArrowBracketFromRight: () => ArrowBracketFromRight,
  ArrowBracketFromUp: () => ArrowBracketFromUp,
  ArrowBracketFromUpDashed: () => ArrowBracketFromUpDashed,
  ArrowBracketToDown: () => ArrowBracketToDown,
  ArrowBracketToLeft: () => ArrowBracketToLeft,
  ArrowBracketToRight: () => ArrowBracketToRight,
  ArrowBracketToUp: () => ArrowBracketToUp,
  ArrowCcw: () => ArrowCcw,
  ArrowCircleDown: () => ArrowCircleDown,
  ArrowCircleDownFill: () => ArrowCircleDownFill,
  ArrowCircleLeft: () => ArrowCircleLeft,
  ArrowCircleLeftFill: () => ArrowCircleLeftFill,
  ArrowCircleRight: () => ArrowCircleRight,
  ArrowCircleRightFill: () => ArrowCircleRightFill,
  ArrowCircleUp: () => ArrowCircleUp,
  ArrowCircleUpFill: () => ArrowCircleUpFill,
  ArrowCw: () => ArrowCw,
  ArrowDown: () => ArrowDown,
  ArrowLeft: () => ArrowLeft,
  ArrowLeftDown: () => ArrowLeftDown,
  ArrowLeftUp: () => ArrowLeftUp,
  ArrowRight: () => ArrowRight,
  ArrowRightDown: () => ArrowRightDown,
  ArrowRightUp: () => ArrowRightUp,
  ArrowSquareDown: () => ArrowSquareDown,
  ArrowSquareDownFill: () => ArrowSquareDownFill,
  ArrowSquareFromDown: () => ArrowSquareFromDown,
  ArrowSquareFromLeft: () => ArrowSquareFromLeft,
  ArrowSquareFromRight: () => ArrowSquareFromRight,
  ArrowSquareFromUp: () => ArrowSquareFromUp,
  ArrowSquareLeft: () => ArrowSquareLeft,
  ArrowSquareLeftDown: () => ArrowSquareLeftDown,
  ArrowSquareLeftDownFill: () => ArrowSquareLeftDownFill,
  ArrowSquareLeftFill: () => ArrowSquareLeftFill,
  ArrowSquareLeftUp: () => ArrowSquareLeftUp,
  ArrowSquareLeftUpFill: () => ArrowSquareLeftUpFill,
  ArrowSquareRight: () => ArrowSquareRight,
  ArrowSquareRightDown: () => ArrowSquareRightDown,
  ArrowSquareRightDownFill: () => ArrowSquareRightDownFill,
  ArrowSquareRightFill: () => ArrowSquareRightFill,
  ArrowSquareRightUp: () => ArrowSquareRightUp,
  ArrowSquareRightUpFill: () => ArrowSquareRightUpFill,
  ArrowSquareToDown: () => ArrowSquareToDown,
  ArrowSquareToLeft: () => ArrowSquareToLeft,
  ArrowSquareToRight: () => ArrowSquareToRight,
  ArrowSquareToUp: () => ArrowSquareToUp,
  ArrowSquareUp: () => ArrowSquareUp,
  ArrowSquareUpFill: () => ArrowSquareUpFill,
  ArrowSwap: () => ArrowSwap,
  ArrowUUpLeft: () => ArrowUUpLeft,
  ArrowUUpRight: () => ArrowUUpRight,
  ArrowUp: () => ArrowUp,
  ArrowsBothHorizontal: () => ArrowsBothHorizontal,
  ArrowsBothVertical: () => ArrowsBothVertical,
  ArrowsCcw: () => ArrowsCcw,
  ArrowsCcwAngular: () => ArrowsCcwAngular,
  ArrowsContract: () => ArrowsContract,
  ArrowsContractSimple: () => ArrowsContractSimple,
  ArrowsCw: () => ArrowsCw,
  ArrowsDownUp: () => ArrowsDownUp,
  ArrowsExpand: () => ArrowsExpand,
  ArrowsExpandSimple: () => ArrowsExpandSimple,
  ArrowsLeftRight: () => ArrowsLeftRight,
  ArrowsOutCardinal: () => ArrowsOutCardinal,
  Asterisk: () => Asterisk,
  At: () => At,
  Atom: () => Atom,
  AtomFill: () => AtomFill,
  Bandaid: () => Bandaid,
  Banknote: () => Banknote,
  BanknotesStack: () => BanknotesStack,
  Barbell: () => Barbell,
  Basketball: () => Basketball,
  BeachUmbrella: () => BeachUmbrella,
  Beaker: () => Beaker,
  BeakerStop: () => BeakerStop,
  Beehouse: () => Beehouse,
  Bell: () => Bell,
  BellDot: () => BellDot,
  BellSlash: () => BellSlash,
  Binary: () => Binary,
  Binoculars: () => Binoculars,
  Bluetooth: () => Bluetooth,
  BoardKanban: () => BoardKanban,
  BoardKanbanFill: () => BoardKanbanFill,
  Book: () => Book,
  BookOpen: () => BookOpen,
  BookOpenFill: () => BookOpenFill,
  Bookmark: () => Bookmark,
  BookmarkFill: () => BookmarkFill,
  Books: () => Books,
  Bowtie: () => Bowtie,
  BowtieFill: () => BowtieFill,
  Bracket: () => Bracket,
  BracketDot: () => BracketDot,
  BracketError: () => BracketError,
  BracketsCurly: () => BracketsCurly,
  BracketsSquare: () => BracketsSquare,
  Brain: () => Brain,
  BrainHourglass: () => BrainHourglass,
  BrainSimple: () => BrainSimple,
  BrainSimplest: () => BrainSimplest,
  BrainSlash: () => BrainSlash,
  Briefcase: () => Briefcase,
  Browser: () => Browser,
  BrowserFill: () => BrowserFill,
  Browsers: () => Browsers,
  BrowsersFill: () => BrowsersFill,
  Brush: () => Brush,
  Bug: () => Bug,
  BugFill: () => BugFill,
  Bugbot: () => Bugbot,
  Building: () => Building,
  Buildings: () => Buildings,
  Bullseye: () => Bullseye,
  Calculator: () => Calculator,
  Calendar: () => Calendar,
  CalendarHourglass: () => CalendarHourglass,
  Camera: () => Camera,
  CameraFill: () => CameraFill,
  Car: () => Car,
  Cardholder: () => Cardholder,
  Castle: () => Castle,
  Cd: () => Cd,
  CdFill: () => CdFill,
  ChartBars: () => ChartBars,
  ChartLine: () => ChartLine,
  ChartPie: () => ChartPie,
  ChartPieFill: () => ChartPieFill,
  ChartPyramid: () => ChartPyramid,
  ChartScatter: () => ChartScatter,
  ChatBubble: () => ChatBubble,
  ChatBubbleChevronsLeftRight: () => ChatBubbleChevronsLeftRight,
  ChatBubbleChevronsLeftRightFill: () => ChatBubbleChevronsLeftRightFill,
  ChatBubbleEllipsis: () => ChatBubbleEllipsis,
  ChatBubbleEllipsisFill: () => ChatBubbleEllipsisFill,
  ChatBubbleExclamation: () => ChatBubbleExclamation,
  ChatBubbleFill: () => ChatBubbleFill,
  ChatBubblePencil: () => ChatBubblePencil,
  ChatBubbleQuestion: () => ChatBubbleQuestion,
  ChatBubbleQuestionFill: () => ChatBubbleQuestionFill,
  ChatBubbles: () => ChatBubbles,
  ChatBubblesFill: () => ChatBubblesFill,
  ChatBubblesGrid: () => ChatBubblesGrid,
  Check: () => Check,
  CheckCircle: () => CheckCircle,
  CheckCircleFill: () => CheckCircleFill,
  CheckSmall: () => CheckSmall,
  CheckSquare: () => CheckSquare,
  CheckSquareFill: () => CheckSquareFill,
  Checks: () => Checks,
  ChefHat: () => ChefHat,
  ChessKing: () => ChessKing,
  ChessTower: () => ChessTower,
  ChevronCircleDown: () => ChevronCircleDown,
  ChevronCircleDownFill: () => ChevronCircleDownFill,
  ChevronCircleLeft: () => ChevronCircleLeft,
  ChevronCircleLeftFill: () => ChevronCircleLeftFill,
  ChevronCircleRight: () => ChevronCircleRight,
  ChevronCircleRightFill: () => ChevronCircleRightFill,
  ChevronCircleUp: () => ChevronCircleUp,
  ChevronCircleUpFill: () => ChevronCircleUpFill,
  ChevronDown: () => ChevronDown,
  ChevronDownMedium: () => ChevronDownMedium,
  ChevronDownSmall: () => ChevronDownSmall,
  ChevronLeft: () => ChevronLeft,
  ChevronLeftMedium: () => ChevronLeftMedium,
  ChevronLeftSmall: () => ChevronLeftSmall,
  ChevronRight: () => ChevronRight,
  ChevronRightMedium: () => ChevronRightMedium,
  ChevronRightSmall: () => ChevronRightSmall,
  ChevronUp: () => ChevronUp,
  ChevronUpDownMedium: () => ChevronUpDownMedium,
  ChevronUpDownSmall: () => ChevronUpDownSmall,
  ChevronUpMedium: () => ChevronUpMedium,
  ChevronUpSmall: () => ChevronUpSmall,
  ChevronsDown: () => ChevronsDown,
  ChevronsDownUp: () => ChevronsDownUp,
  ChevronsLeft: () => ChevronsLeft,
  ChevronsLeftRight: () => ChevronsLeftRight,
  ChevronsRight: () => ChevronsRight,
  ChevronsRightDottedLeft: () => ChevronsRightDottedLeft,
  ChevronsUp: () => ChevronsUp,
  ChevronsUpDown: () => ChevronsUpDown,
  Chip: () => Chip,
  ChipSimple: () => ChipSimple,
  Circle: () => Circle,
  CircleCircle: () => CircleCircle,
  CircleCircleFill: () => CircleCircleFill,
  CircleDashed: () => CircleDashed,
  CircleFill: () => CircleFill,
  Circles: () => Circles,
  CirclesCheck: () => CirclesCheck,
  CirclesFill: () => CirclesFill,
  Clipboard: () => Clipboard,
  Clock: () => Clock,
  ClockFill: () => ClockFill,
  Clone: () => Clone,
  CloneFill: () => CloneFill,
  Close: () => Close,
  Cloud: () => Cloud,
  CloudArrowDown: () => CloudArrowDown,
  CloudArrowUp: () => CloudArrowUp,
  CloudFill: () => CloudFill,
  Code: () => Code,
  CodeSimple: () => CodeSimple,
  Cog: () => Cog,
  CogFill: () => CogFill,
  Collection: () => Collection,
  CollectionFill: () => CollectionFill,
  CollectionPlus: () => CollectionPlus,
  CollectionPlusFill: () => CollectionPlusFill,
  ColorMode: () => ColorMode,
  ColorModeFill: () => ColorModeFill,
  Command: () => Command,
  Comment: () => Comment,
  CommentDashed: () => CommentDashed,
  CommentDot: () => CommentDot,
  Comments: () => Comments,
  Compass: () => Compass,
  CompassCheck: () => CompassCheck,
  CompassDot: () => CompassDot,
  CompassFill: () => CompassFill,
  Cookie: () => Cookie,
  CookieFill: () => CookieFill,
  Copy: () => Copy,
  CopyFill: () => CopyFill,
  CornersIn: () => CornersIn,
  CornersOut: () => CornersOut,
  CornersOutCheck: () => CornersOutCheck,
  CornersOutSparkle: () => CornersOutSparkle,
  CostHigh: () => CostHigh,
  CostLow: () => CostLow,
  CostMedium: () => CostMedium,
  CreditCard: () => CreditCard,
  CreditCardFill: () => CreditCardFill,
  CrossMedical: () => CrossMedical,
  Crosshair: () => Crosshair,
  Crown: () => Crown,
  CrownFill: () => CrownFill,
  CrystalBall: () => CrystalBall,
  Cube: () => Cube,
  CubeCoordinates: () => CubeCoordinates,
  CubeFill: () => CubeFill,
  CubeNodes: () => CubeNodes,
  CubeNodesFill: () => CubeNodesFill,
  CubeTransparent: () => CubeTransparent,
  CubeTransparentFill: () => CubeTransparentFill,
  CurrencyBtc: () => CurrencyBtc,
  CurrencyDollar: () => CurrencyDollar,
  CurrencyEth: () => CurrencyEth,
  CurrencyEthFill: () => CurrencyEthFill,
  CursorLogoFill: () => CursorLogoFill,
  CursorText: () => CursorText,
  Cutlery: () => Cutlery,
  Cylinder: () => Cylinder,
  Dashboard: () => Dashboard,
  Database: () => Database,
  DatabaseFill: () => DatabaseFill,
  DatabaseNetwork: () => DatabaseNetwork,
  DebugRestart: () => DebugRestart,
  DebugStart: () => DebugStart,
  DebugStartFill: () => DebugStartFill,
  DebugStop: () => DebugStop,
  DebugStopFill: () => DebugStopFill,
  DeckchairUmbrella: () => DeckchairUmbrella,
  DeviceCamera: () => DeviceCamera,
  DeviceCameraFill: () => DeviceCameraFill,
  DeviceCameraVideo: () => DeviceCameraVideo,
  DeviceCameraVideoFill: () => DeviceCameraVideoFill,
  Diagram: () => Diagram,
  Diff: () => Diff,
  DiffAdded: () => DiffAdded,
  DiffAddedFill: () => DiffAddedFill,
  DiffFill: () => DiffFill,
  DiffIgnored: () => DiffIgnored,
  DiffIgnoredFill: () => DiffIgnoredFill,
  DiffModified: () => DiffModified,
  DiffModifiedFill: () => DiffModifiedFill,
  DiffMultiple: () => DiffMultiple,
  DiffMultipleFill: () => DiffMultipleFill,
  DiffRemoved: () => DiffRemoved,
  DiffRemovedFill: () => DiffRemovedFill,
  DiffRenamed: () => DiffRenamed,
  DiffRenamedFill: () => DiffRenamedFill,
  DiffSingle: () => DiffSingle,
  DiffSingleArrowRightUp: () => DiffSingleArrowRightUp,
  DiffSingleDot: () => DiffSingleDot,
  DiffSingleFill: () => DiffSingleFill,
  Discard: () => Discard,
  Display: () => Display,
  DisplayCheck: () => DisplayCheck,
  DisplayCircle: () => DisplayCircle,
  DisplayConnect: () => DisplayConnect,
  DisplayFill: () => DisplayFill,
  DisplayPlay: () => DisplayPlay,
  DisplayWaves: () => DisplayWaves,
  Displays: () => Displays,
  DisplaysFill: () => DisplaysFill,
  Dot: () => Dot,
  Dots3Horizontal: () => Dots3Horizontal,
  Dots3Vertical: () => Dots3Vertical,
  Drop: () => Drop,
  DropFill: () => DropFill,
  Easel: () => Easel,
  Edit: () => Edit,
  Elephant: () => Elephant,
  ElephantFill: () => ElephantFill,
  EnvelopeOpen: () => EnvelopeOpen,
  Eraser: () => Eraser,
  Error: () => Error,
  ErrorFill: () => ErrorFill,
  ExclamationCircle: () => ExclamationCircle,
  ExclamationCircleFill: () => ExclamationCircleFill,
  ExclamationTriangle: () => ExclamationTriangle,
  ExecutionParallel: () => ExecutionParallel,
  ExecutionSequential: () => ExecutionSequential,
  Extensions: () => Extensions,
  ExtensionsFill: () => ExtensionsFill,
  Eye: () => Eye,
  EyeClosed: () => EyeClosed,
  EyeFill: () => EyeFill,
  EyeSlash: () => EyeSlash,
  FastBackward: () => FastBackward,
  FastForward: () => FastForward,
  File: () => File,
  FileAdd: () => FileAdd,
  FileArrowRightUp: () => FileArrowRightUp,
  FileChevronsLeftRight: () => FileChevronsLeftRight,
  FileFill: () => FileFill,
  FileImage: () => FileImage,
  FileList: () => FileList,
  FileLock: () => FileLock,
  FilePdf: () => FilePdf,
  FileText: () => FileText,
  FileTextFill: () => FileTextFill,
  FileTypeAdobeIllustrator: () => FileTypeAdobeIllustrator,
  FileTypeAdobePhotoshop: () => FileTypeAdobePhotoshop,
  FileTypeBabel: () => FileTypeBabel,
  FileTypeBazel: () => FileTypeBazel,
  FileTypeBazelFill: () => FileTypeBazelFill,
  FileTypeBevy: () => FileTypeBevy,
  FileTypeBevyFill: () => FileTypeBevyFill,
  FileTypeBicep: () => FileTypeBicep,
  FileTypeBicepFill: () => FileTypeBicepFill,
  FileTypeBiomejs: () => FileTypeBiomejs,
  FileTypeBiomejsFill: () => FileTypeBiomejsFill,
  FileTypeBower: () => FileTypeBower,
  FileTypeBowerFill: () => FileTypeBowerFill,
  FileTypeBun: () => FileTypeBun,
  FileTypeBunFill: () => FileTypeBunFill,
  FileTypeCPlusPlus: () => FileTypeCPlusPlus,
  FileTypeCSharp: () => FileTypeCSharp,
  FileTypeClojure: () => FileTypeClojure,
  FileTypeClojureFill: () => FileTypeClojureFill,
  FileTypeCrystal: () => FileTypeCrystal,
  FileTypeCrystalFill: () => FileTypeCrystalFill,
  FileTypeCuda: () => FileTypeCuda,
  FileTypeDart: () => FileTypeDart,
  FileTypeDartFill: () => FileTypeDartFill,
  FileTypeDocker: () => FileTypeDocker,
  FileTypeDockerFill: () => FileTypeDockerFill,
  FileTypeEjs: () => FileTypeEjs,
  FileTypeElixir: () => FileTypeElixir,
  FileTypeElixirFill: () => FileTypeElixirFill,
  FileTypeEslint: () => FileTypeEslint,
  FileTypeEslintFill: () => FileTypeEslintFill,
  FileTypeFSharp: () => FileTypeFSharp,
  FileTypeFSharpFill: () => FileTypeFSharpFill,
  FileTypeFirebase: () => FileTypeFirebase,
  FileTypeFirebaseFill: () => FileTypeFirebaseFill,
  FileTypeGeckodriver: () => FileTypeGeckodriver,
  FileTypeGeckodriverFill: () => FileTypeGeckodriverFill,
  FileTypeGitMeta: () => FileTypeGitMeta,
  FileTypeGitMetaFill: () => FileTypeGitMetaFill,
  FileTypeGo: () => FileTypeGo,
  FileTypeGodot: () => FileTypeGodot,
  FileTypeGodotFill: () => FileTypeGodotFill,
  FileTypeGrails: () => FileTypeGrails,
  FileTypeGrailsFill: () => FileTypeGrailsFill,
  FileTypeGraphql: () => FileTypeGraphql,
  FileTypeGraphqlFill: () => FileTypeGraphqlFill,
  FileTypeGroovy: () => FileTypeGroovy,
  FileTypeGroovyFill: () => FileTypeGroovyFill,
  FileTypeGrunt: () => FileTypeGrunt,
  FileTypeGruntFill: () => FileTypeGruntFill,
  FileTypeGulp: () => FileTypeGulp,
  FileTypeHaml: () => FileTypeHaml,
  FileTypeHamlFill: () => FileTypeHamlFill,
  FileTypeHandlebars: () => FileTypeHandlebars,
  FileTypeHandlebarsFill: () => FileTypeHandlebarsFill,
  FileTypeHaskell: () => FileTypeHaskell,
  FileTypeIonic: () => FileTypeIonic,
  FileTypeIonicFill: () => FileTypeIonicFill,
  FileTypeJava: () => FileTypeJava,
  FileTypeJavascript: () => FileTypeJavascript,
  FileTypeJulia: () => FileTypeJulia,
  FileTypeJuliaFill: () => FileTypeJuliaFill,
  FileTypeJupyter: () => FileTypeJupyter,
  FileTypeJupyterFill: () => FileTypeJupyterFill,
  FileTypeKarma: () => FileTypeKarma,
  FileTypeKotlin: () => FileTypeKotlin,
  FileTypeKotlinFill: () => FileTypeKotlinFill,
  FileTypeLatex: () => FileTypeLatex,
  FileTypeLiquid: () => FileTypeLiquid,
  FileTypeLiquidFill: () => FileTypeLiquidFill,
  FileTypeMaven: () => FileTypeMaven,
  FileTypeMavenFill: () => FileTypeMavenFill,
  FileTypeMustache: () => FileTypeMustache,
  FileTypeNpm: () => FileTypeNpm,
  FileTypeNpmFill: () => FileTypeNpmFill,
  FileTypeNunjucks: () => FileTypeNunjucks,
  FileTypeOcaml: () => FileTypeOcaml,
  FileTypeOcamlFill: () => FileTypeOcamlFill,
  FileTypeOdata: () => FileTypeOdata,
  FileTypeOdataFill: () => FileTypeOdataFill,
  FileTypePdf: () => FileTypePdf,
  FileTypePerl: () => FileTypePerl,
  FileTypePerlFill: () => FileTypePerlFill,
  FileTypePlatformio: () => FileTypePlatformio,
  FileTypePlatformioFill: () => FileTypePlatformioFill,
  FileTypePowershell: () => FileTypePowershell,
  FileTypePowershellFill: () => FileTypePowershellFill,
  FileTypePrettier: () => FileTypePrettier,
  FileTypePrettierFill: () => FileTypePrettierFill,
  FileTypePrisma: () => FileTypePrisma,
  FileTypePrismaFill: () => FileTypePrismaFill,
  FileTypeProlog: () => FileTypeProlog,
  FileTypePrologFill: () => FileTypePrologFill,
  FileTypePuppet: () => FileTypePuppet,
  FileTypePuppetFill: () => FileTypePuppetFill,
  FileTypePython: () => FileTypePython,
  FileTypePythonFill: () => FileTypePythonFill,
  FileTypeReason: () => FileTypeReason,
  FileTypeRescript: () => FileTypeRescript,
  FileTypeRescriptFill: () => FileTypeRescriptFill,
  FileTypeRollup: () => FileTypeRollup,
  FileTypeRollupFill: () => FileTypeRollupFill,
  FileTypeRust: () => FileTypeRust,
  FileTypeRustFill: () => FileTypeRustFill,
  FileTypeSass: () => FileTypeSass,
  FileTypeSbt: () => FileTypeSbt,
  FileTypeScala: () => FileTypeScala,
  FileTypeScalaFill: () => FileTypeScalaFill,
  FileTypeSlim: () => FileTypeSlim,
  FileTypeSlimFill: () => FileTypeSlimFill,
  FileTypeStylus: () => FileTypeStylus,
  FileTypeSublime: () => FileTypeSublime,
  FileTypeSublimeFill: () => FileTypeSublimeFill,
  FileTypeSvelte: () => FileTypeSvelte,
  FileTypeSwift: () => FileTypeSwift,
  FileTypeSwiftFill: () => FileTypeSwiftFill,
  FileTypeTerraform: () => FileTypeTerraform,
  FileTypeTerraformFill: () => FileTypeTerraformFill,
  FileTypeTypescript: () => FileTypeTypescript,
  FileTypeVala: () => FileTypeVala,
  FileTypeVite: () => FileTypeVite,
  FileTypeViteFill: () => FileTypeViteFill,
  FileTypeVsc: () => FileTypeVsc,
  FileTypeVscFill: () => FileTypeVscFill,
  FileTypeVue: () => FileTypeVue,
  FileTypeVueFill: () => FileTypeVueFill,
  FileTypeWebAssembly: () => FileTypeWebAssembly,
  FileTypeWebAssemblyFill: () => FileTypeWebAssemblyFill,
  FileTypeWebpack: () => FileTypeWebpack,
  FileTypeWebpackFill: () => FileTypeWebpackFill,
  FileTypeWindows: () => FileTypeWindows,
  FileTypeWindowsFill: () => FileTypeWindowsFill,
  FileTypeYarn: () => FileTypeYarn,
  FileTypeYarnFill: () => FileTypeYarnFill,
  FileTypeZig: () => FileTypeZig,
  Files: () => Files,
  FilesFill: () => FilesFill,
  FilmReel: () => FilmReel,
  FilmStrip: () => FilmStrip,
  FilmStripFill: () => FilmStripFill,
  Filter: () => Filter,
  FilterSimple: () => FilterSimple,
  Flag: () => Flag,
  FlagFill: () => FlagFill,
  FlagHill: () => FlagHill,
  Flame: () => Flame,
  FloppyDisc: () => FloppyDisc,
  FloppyDiscFill: () => FloppyDiscFill,
  FoldDashed: () => FoldDashed,
  Folder: () => Folder,
  FolderArrowRightUp: () => FolderArrowRightUp,
  FolderCheck: () => FolderCheck,
  FolderDashed: () => FolderDashed,
  FolderFill: () => FolderFill,
  FolderLibrary: () => FolderLibrary,
  FolderOpen: () => FolderOpen,
  FolderPlus: () => FolderPlus,
  Folders: () => Folders,
  Fork: () => Fork,
  GameController: () => GameController,
  GameControllerRetro: () => GameControllerRetro,
  Gauge: () => Gauge,
  Gem: () => Gem,
  GemFill: () => GemFill,
  Gift: () => Gift,
  GitBranch: () => GitBranch,
  GitBranchFill: () => GitBranchFill,
  GitCommit: () => GitCommit,
  GitCommitFill: () => GitCommitFill,
  GitCommitHorizontal: () => GitCommitHorizontal,
  GitCommitHorizontalFill: () => GitCommitHorizontalFill,
  GitCompare: () => GitCompare,
  GitCompareFill: () => GitCompareFill,
  GitFetch: () => GitFetch,
  GitFork: () => GitFork,
  GitForkFill: () => GitForkFill,
  GitMerge: () => GitMerge,
  GitMergeFill: () => GitMergeFill,
  GitPull: () => GitPull,
  GitPullFill: () => GitPullFill,
  GitPullRequest: () => GitPullRequest,
  GitPullRequestClosed: () => GitPullRequestClosed,
  GitPullRequestClosedFill: () => GitPullRequestClosedFill,
  GitPullRequestCreate: () => GitPullRequestCreate,
  GitPullRequestCreateFill: () => GitPullRequestCreateFill,
  GitPullRequestDone: () => GitPullRequestDone,
  GitPullRequestDoneFill: () => GitPullRequestDoneFill,
  GitPullRequestDraft: () => GitPullRequestDraft,
  GitPullRequestDraftFill: () => GitPullRequestDraftFill,
  GitPullRequestFill: () => GitPullRequestFill,
  GitPush: () => GitPush,
  GitPushFill: () => GitPushFill,
  Globe: () => Globe,
  GlobeFill: () => GlobeFill,
  GraduationCap: () => GraduationCap,
  Graph: () => Graph,
  GraphLine: () => GraphLine,
  GraphScatter: () => GraphScatter,
  Grid: () => Grid,
  GridPlus: () => GridPlus,
  GridSparkle: () => GridSparkle,
  Gripper: () => Gripper,
  Hamburger: () => Hamburger,
  Hammer: () => Hammer,
  Hash: () => Hash,
  Hat: () => Hat,
  Headphones: () => Headphones,
  Headset: () => Headset,
  Heart: () => Heart,
  HeartFill: () => HeartFill,
  Hexagon: () => Hexagon,
  HexagonFill: () => HexagonFill,
  History: () => History,
  Hourglass: () => Hourglass,
  House: () => House,
  ICircle: () => ICircle,
  ICircleFill: () => ICircleFill,
  Image: () => Image,
  ImageFill: () => ImageFill,
  ImageSquare: () => ImageSquare,
  ImageSquareFill: () => ImageSquareFill,
  Inbox: () => Inbox,
  Infinity: () => Infinity,
  Inspect: () => Inspect,
  Issue: () => Issue,
  IssueClosed: () => IssueClosed,
  IssueClosedFill: () => IssueClosedFill,
  IssueDraft: () => IssueDraft,
  Joystick: () => Joystick,
  Json: () => Json,
  Key: () => Key,
  Keyboard: () => Keyboard,
  KeyboardTab: () => KeyboardTab,
  Laptop: () => Laptop,
  LaptopFill: () => LaptopFill,
  Layers: () => Layers,
  LayersFill: () => LayersFill,
  LayoutBento: () => LayoutBento,
  LayoutDialog: () => LayoutDialog,
  LayoutEmpty: () => LayoutEmpty,
  LayoutFloatingWindow: () => LayoutFloatingWindow,
  LayoutPanelBottom: () => LayoutPanelBottom,
  LayoutPanelBottomDock: () => LayoutPanelBottomDock,
  LayoutPanelBottomFill: () => LayoutPanelBottomFill,
  LayoutPanelBottomOn: () => LayoutPanelBottomOn,
  LayoutPanelBottomUndock: () => LayoutPanelBottomUndock,
  LayoutSidebarLeft: () => LayoutSidebarLeft,
  LayoutSidebarLeftDock: () => LayoutSidebarLeftDock,
  LayoutSidebarLeftFill: () => LayoutSidebarLeftFill,
  LayoutSidebarLeftOn: () => LayoutSidebarLeftOn,
  LayoutSidebarLeftUndock: () => LayoutSidebarLeftUndock,
  LayoutSidebarRight: () => LayoutSidebarRight,
  LayoutSidebarRightDock: () => LayoutSidebarRightDock,
  LayoutSidebarRightFill: () => LayoutSidebarRightFill,
  LayoutSidebarRightOn: () => LayoutSidebarRightOn,
  LayoutSidebarRightUndock: () => LayoutSidebarRightUndock,
  LayoutSplitHorizontal: () => LayoutSplitHorizontal,
  LayoutSplitHorizontalDashed: () => LayoutSplitHorizontalDashed,
  LayoutSplitHorizontalFill: () => LayoutSplitHorizontalFill,
  LayoutSplitHorizontalRightDock: () => LayoutSplitHorizontalRightDock,
  LayoutSplitHorizontalRightUndock: () => LayoutSplitHorizontalRightUndock,
  LayoutSplitVertical: () => LayoutSplitVertical,
  LayoutSplitVerticalFill: () => LayoutSplitVerticalFill,
  Leaf: () => Leaf,
  Lego: () => Lego,
  Library: () => Library,
  Lightbulb: () => Lightbulb,
  LightbulbFill: () => LightbulbFill,
  LightbulbSparkle: () => LightbulbSparkle,
  LightbulbSparkleFill: () => LightbulbSparkleFill,
  Lightning: () => Lightning,
  LightningFill: () => LightningFill,
  Link: () => Link,
  LinkExternal: () => LinkExternal,
  LinkExternalFill: () => LinkExternalFill,
  ListBullets: () => ListBullets,
  ListChecks: () => ListChecks,
  ListOrdered: () => ListOrdered,
  ListTodo: () => ListTodo,
  ListTodoFill: () => ListTodoFill,
  ListTodoSubtask: () => ListTodoSubtask,
  ListX: () => ListX,
  LockLocked: () => LockLocked,
  LockLockedFill: () => LockLockedFill,
  LockUnlocked: () => LockUnlocked,
  LockUnlockedFill: () => LockUnlockedFill,
  LogoAi21: () => LogoAi21,
  LogoAmazon: () => LogoAmazon,
  LogoAmazonS3: () => LogoAmazonS3,
  LogoAnthropic: () => LogoAnthropic,
  LogoAsana: () => LogoAsana,
  LogoAwsBedrock: () => LogoAwsBedrock,
  LogoAzure: () => LogoAzure,
  LogoAzureDevops: () => LogoAzureDevops,
  LogoCerebras: () => LogoCerebras,
  LogoCohere: () => LogoCohere,
  LogoCursor: () => LogoCursor,
  LogoDatabricks: () => LogoDatabricks,
  LogoDatadog: () => LogoDatadog,
  LogoDeepinfra: () => LogoDeepinfra,
  LogoDeepseek: () => LogoDeepseek,
  LogoFigma: () => LogoFigma,
  LogoFireworks: () => LogoFireworks,
  LogoGemini: () => LogoGemini,
  LogoGithub: () => LogoGithub,
  LogoGithubActions: () => LogoGithubActions,
  LogoGitlab: () => LogoGitlab,
  LogoGoogleCloudStorage: () => LogoGoogleCloudStorage,
  LogoGrafana: () => LogoGrafana,
  LogoGroq: () => LogoGroq,
  LogoJira: () => LogoJira,
  LogoLinear: () => LogoLinear,
  LogoMarkdown: () => LogoMarkdown,
  LogoMeta: () => LogoMeta,
  LogoMicrosoft: () => LogoMicrosoft,
  LogoMicrosoftTeams: () => LogoMicrosoftTeams,
  LogoMistral: () => LogoMistral,
  LogoMoonshot: () => LogoMoonshot,
  LogoNotion: () => LogoNotion,
  LogoNvidia: () => LogoNvidia,
  LogoOllama: () => LogoOllama,
  LogoOpenai: () => LogoOpenai,
  LogoOpenrouter: () => LogoOpenrouter,
  LogoPerplexity: () => LogoPerplexity,
  LogoPython: () => LogoPython,
  LogoQwen: () => LogoQwen,
  LogoSalesforce: () => LogoSalesforce,
  LogoSambanova: () => LogoSambanova,
  LogoSentry: () => LogoSentry,
  LogoSlack: () => LogoSlack,
  LogoTogetherAi: () => LogoTogetherAi,
  LogoVllm: () => LogoVllm,
  LogoVscode: () => LogoVscode,
  LogoX: () => LogoX,
  LogoXai: () => LogoXai,
  LogoZapier: () => LogoZapier,
  LogoZendesk: () => LogoZendesk,
  MacMini: () => MacMini,
  MagicWand: () => MagicWand,
  Magnet: () => Magnet,
  MagnifyingGlass: () => MagnifyingGlass,
  MagnifyingGlassFuzzy: () => MagnifyingGlassFuzzy,
  MagnifyingGlassMinus: () => MagnifyingGlassMinus,
  MagnifyingGlassMinusFill: () => MagnifyingGlassMinusFill,
  MagnifyingGlassPlus: () => MagnifyingGlassPlus,
  MagnifyingGlassPlusFill: () => MagnifyingGlassPlusFill,
  MagnifyingGlassSlashCircle: () => MagnifyingGlassSlashCircle,
  MagnifyingGlassSparkle: () => MagnifyingGlassSparkle,
  Mail: () => Mail,
  MailFill: () => MailFill,
  Map: () => Map,
  MapPin: () => MapPin,
  MapPinFill: () => MapPinFill,
  Markdown: () => Markdown,
  MaskHappy: () => MaskHappy,
  MasksHappy: () => MasksHappy,
  Mcp: () => Mcp,
  Megaphone: () => Megaphone,
  Mention: () => Mention,
  Menu: () => Menu,
  Merge: () => Merge,
  Mic: () => Mic,
  MicFill: () => MicFill,
  Minus: () => Minus,
  MinusCircle: () => MinusCircle,
  MinusCircleFill: () => MinusCircleFill,
  MinusSmall: () => MinusSmall,
  Mobile: () => Mobile,
  MobileFill: () => MobileFill,
  Moon: () => Moon,
  MoonFill: () => MoonFill,
  MoonSparkle: () => MoonSparkle,
  MoonZ: () => MoonZ,
  Music: () => Music,
  MusicFill: () => MusicFill,
  Mute: () => Mute,
  MuteFill: () => MuteFill,
  Newspaper: () => Newspaper,
  Note: () => Note,
  OneCircle: () => OneCircle,
  Organization: () => Organization,
  Owl: () => Owl,
  OwlFill: () => OwlFill,
  Package: () => Package,
  PackageFill: () => PackageFill,
  PackageZipper: () => PackageZipper,
  PackageZipperFill: () => PackageZipperFill,
  PaintRoller: () => PaintRoller,
  Palette: () => Palette,
  PaletteFill: () => PaletteFill,
  Paperclip: () => Paperclip,
  Paperplane: () => Paperplane,
  PaperplaneFill: () => PaperplaneFill,
  Paragraph: () => Paragraph,
  Pass: () => Pass,
  PassFill: () => PassFill,
  Pause: () => Pause,
  PauseCircle: () => PauseCircle,
  PauseCircleFill: () => PauseCircleFill,
  Paw: () => Paw,
  PenNib: () => PenNib,
  PencilSquare: () => PencilSquare,
  Pentagon: () => Pentagon,
  PentagonFill: () => PentagonFill,
  People3: () => People3,
  Percent: () => Percent,
  Person: () => Person,
  PersonChatBubble: () => PersonChatBubble,
  PersonFill: () => PersonFill,
  PersonPlus: () => PersonPlus,
  Piano: () => Piano,
  Pilcrow: () => Pilcrow,
  Pin: () => Pin,
  PinFill: () => PinFill,
  PinSlash: () => PinSlash,
  Pipe: () => Pipe,
  PipeFill: () => PipeFill,
  Plan: () => Plan,
  PlanFill: () => PlanFill,
  Plane: () => Plane,
  Play: () => Play,
  PlayBug: () => PlayBug,
  PlayCircle: () => PlayCircle,
  PlayCircleFill: () => PlayCircleFill,
  PlayFill: () => PlayFill,
  PlaySlow: () => PlaySlow,
  PlaySuperFast: () => PlaySuperFast,
  PlaybackLoop: () => PlaybackLoop,
  PlaysBug: () => PlaysBug,
  Plug: () => Plug,
  PlugFill: () => PlugFill,
  PlugSlash: () => PlugSlash,
  Plus: () => Plus,
  PlusCircle: () => PlusCircle,
  PlusCircleFill: () => PlusCircleFill,
  PlusMinus: () => PlusMinus,
  PointerArrow: () => PointerArrow,
  PointerArrowFill: () => PointerArrowFill,
  Pug: () => Pug,
  PugFill: () => PugFill,
  Pulse: () => Pulse,
  PuzzlePiece: () => PuzzlePiece,
  Question: () => Question,
  QuestionCircle: () => QuestionCircle,
  QuestionCircleFill: () => QuestionCircleFill,
  Quote: () => Quote,
  Radar: () => Radar,
  RadioTower: () => RadioTower,
  RectMagnifyingGlass: () => RectMagnifyingGlass,
  Regex: () => Regex,
  RemoteControl: () => RemoteControl,
  RemoteControlFill: () => RemoteControlFill,
  Return: () => Return,
  Review: () => Review,
  Robot: () => Robot,
  RobotFill: () => RobotFill,
  Rocket: () => Rocket,
  RockingChair: () => RockingChair,
  Rss: () => Rss,
  Ruler: () => Ruler,
  Satellite: () => Satellite,
  Scales: () => Scales,
  Seal: () => Seal,
  SealFill: () => SealFill,
  Server: () => Server,
  Servers: () => Servers,
  ShapesSquareCircle: () => ShapesSquareCircle,
  ShapesSquareCircleFill: () => ShapesSquareCircleFill,
  Share: () => Share,
  Shield: () => Shield,
  ShieldCheck: () => ShieldCheck,
  ShieldCheckFill: () => ShieldCheckFill,
  ShieldFill: () => ShieldFill,
  ShieldQuestion: () => ShieldQuestion,
  ShieldQuestionFill: () => ShieldQuestionFill,
  ShieldX: () => ShieldX,
  ShieldXFill: () => ShieldXFill,
  ShoeFast: () => ShoeFast,
  ShoppingBag: () => ShoppingBag,
  ShoppingBasket: () => ShoppingBasket,
  Signal: () => Signal,
  SlashCircle: () => SlashCircle,
  Sliders: () => Sliders,
  SlidersFill: () => SlidersFill,
  Smartwatch: () => Smartwatch,
  SmileyHappy: () => SmileyHappy,
  SmileyHappyFill: () => SmileyHappyFill,
  SmileyHappySquare: () => SmileyHappySquare,
  SmileyNeutral: () => SmileyNeutral,
  SmileyNeutralFill: () => SmileyNeutralFill,
  SmileyPlus: () => SmileyPlus,
  SmileySad: () => SmileySad,
  SmileySadFill: () => SmileySadFill,
  Snowflake: () => Snowflake,
  SoccerBall: () => SoccerBall,
  SortAscending: () => SortAscending,
  SortDescending: () => SortDescending,
  SpeakerHifi: () => SpeakerHifi,
  Spinner: () => Spinner,
  Split: () => Split,
  Sprint: () => Sprint,
  Square: () => Square,
  SquareDashed: () => SquareDashed,
  SquareDot: () => SquareDot,
  SquareFill: () => SquareFill,
  Squares: () => Squares,
  SquaresFill: () => SquaresFill,
  SquaresMinus: () => SquaresMinus,
  SquaresMinusFill: () => SquaresMinusFill,
  SquaresPlus: () => SquaresPlus,
  SquaresPlusFill: () => SquaresPlusFill,
  SquaresX: () => SquaresX,
  SquaresXFill: () => SquaresXFill,
  Star: () => Star,
  StarFill: () => StarFill,
  StarFull: () => StarFull,
  Stop: () => Stop,
  StopCircle: () => StopCircle,
  StopCircleFill: () => StopCircleFill,
  StopFill: () => StopFill,
  Stopwatch: () => Stopwatch,
  Storefront: () => Storefront,
  Sun: () => Sun,
  SunFill: () => SunFill,
  Swatches: () => Swatches,
  TShirt: () => TShirt,
  Table: () => Table,
  TableFill: () => TableFill,
  Tabs: () => Tabs,
  Tag: () => Tag,
  TagFill: () => TagFill,
  TagsChevronDown: () => TagsChevronDown,
  TagsChevronDownFill: () => TagsChevronDownFill,
  TagsChevronLeft: () => TagsChevronLeft,
  TagsChevronLeftFill: () => TagsChevronLeftFill,
  TagsChevronRight: () => TagsChevronRight,
  TagsChevronRightFill: () => TagsChevronRightFill,
  TagsChevronUp: () => TagsChevronUp,
  TagsChevronUpFill: () => TagsChevronUpFill,
  Terminal: () => Terminal,
  TerminalRectangle: () => TerminalRectangle,
  TerminalRectangleFill: () => TerminalRectangleFill,
  TextAa: () => TextAa,
  TextAb: () => TextAb,
  TextB: () => TextB,
  TextC: () => TextC,
  TextD: () => TextD,
  TextItalic: () => TextItalic,
  TextJ: () => TextJ,
  TextR: () => TextR,
  TextS: () => TextS,
  TextStrikethrough: () => TextStrikethrough,
  TextT: () => TextT,
  TextTSquare: () => TextTSquare,
  TextTSquareFill: () => TextTSquareFill,
  TextTt: () => TextTt,
  TextY: () => TextY,
  ThinkingHigh: () => ThinkingHigh,
  ThinkingLow: () => ThinkingLow,
  ThinkingMedium: () => ThinkingMedium,
  ThreadsParallel: () => ThreadsParallel,
  ThreadsSingle: () => ThreadsSingle,
  ThreeBars: () => ThreeBars,
  ThumbsDown: () => ThumbsDown,
  ThumbsDownFill: () => ThumbsDownFill,
  ThumbsUp: () => ThumbsUp,
  ThumbsUpFill: () => ThumbsUpFill,
  TrafficCone: () => TrafficCone,
  Trash: () => Trash,
  TrashFill: () => TrashFill,
  Tray: () => Tray,
  TreasureChest: () => TreasureChest,
  TrendingDown: () => TrendingDown,
  TrendingUp: () => TrendingUp,
  TriangleSmallDown: () => TriangleSmallDown,
  TriangleSmallLeft: () => TriangleSmallLeft,
  TriangleSmallRight: () => TriangleSmallRight,
  TriangleSmallUp: () => TriangleSmallUp,
  Twig: () => Twig,
  UnfoldDashed: () => UnfoldDashed,
  Unmute: () => Unmute,
  UnmuteFill: () => UnmuteFill,
  Unverified: () => Unverified,
  Vault: () => Vault,
  Verified: () => Verified,
  VerifiedFill: () => VerifiedFill,
  Versions: () => Versions,
  VersionsFill: () => VersionsFill,
  Vm: () => Vm,
  VmFill: () => VmFill,
  Vr: () => Vr,
  VrHeadset: () => VrHeadset,
  VrHeadsetHead: () => VrHeadsetHead,
  Wallet: () => Wallet,
  Warning: () => Warning,
  Watch: () => Watch,
  Waveform: () => Waveform,
  WholeWord: () => WholeWord,
  Window: () => Window,
  WindowFill: () => WindowFill,
  Windows: () => Windows,
  WindowsFill: () => WindowsFill,
  WrapText: () => WrapText,
  Wrench: () => Wrench,
  XCircle: () => XCircle,
  XCircleFill: () => XCircleFill,
  Yarn: () => Yarn,
  YarnFill: () => YarnFill,
  Zipper: () => Zipper,
  ZipperFill: () => ZipperFill,
  ZoomIn: () => ZoomIn,
  ZoomInFill: () => ZoomInFill,
  ZoomOut: () => ZoomOut,
  ZoomOutFill: () => ZoomOutFill,
  Zzz: () => Zzz,
  strokeWidthFor: () => strokeWidthFor
});
var stroke_exports = {};
__export(stroke_exports, {
  Account: () => Account,
  Add: () => Add,
  Agent: () => Agent,
  AgentCircle: () => AgentCircle,
  AgentLock: () => AgentLock,
  AgentSquare: () => AgentSquare,
  Agents: () => Agents,
  AgentsSwarm: () => AgentsSwarm,
  AlarmClock: () => AlarmClock,
  Archive: () => Archive,
  ArmyBase: () => ArmyBase,
  ArrowBlockDown: () => ArrowBlockDown,
  ArrowBlockLeft: () => ArrowBlockLeft,
  ArrowBlockLineDown: () => ArrowBlockLineDown,
  ArrowBlockLineLeft: () => ArrowBlockLineLeft,
  ArrowBlockLineRight: () => ArrowBlockLineRight,
  ArrowBlockLineUp: () => ArrowBlockLineUp,
  ArrowBlockRight: () => ArrowBlockRight,
  ArrowBlockUp: () => ArrowBlockUp,
  ArrowBracketFromDown: () => ArrowBracketFromDown,
  ArrowBracketFromLeft: () => ArrowBracketFromLeft,
  ArrowBracketFromRight: () => ArrowBracketFromRight,
  ArrowBracketFromUp: () => ArrowBracketFromUp,
  ArrowBracketFromUpDashed: () => ArrowBracketFromUpDashed,
  ArrowBracketToDown: () => ArrowBracketToDown,
  ArrowBracketToLeft: () => ArrowBracketToLeft,
  ArrowBracketToRight: () => ArrowBracketToRight,
  ArrowBracketToUp: () => ArrowBracketToUp,
  ArrowCcw: () => ArrowCcw,
  ArrowCircleDown: () => ArrowCircleDown,
  ArrowCircleLeft: () => ArrowCircleLeft,
  ArrowCircleRight: () => ArrowCircleRight,
  ArrowCircleUp: () => ArrowCircleUp,
  ArrowCw: () => ArrowCw,
  ArrowDown: () => ArrowDown,
  ArrowLeft: () => ArrowLeft,
  ArrowLeftDown: () => ArrowLeftDown,
  ArrowLeftUp: () => ArrowLeftUp,
  ArrowRight: () => ArrowRight,
  ArrowRightDown: () => ArrowRightDown,
  ArrowRightUp: () => ArrowRightUp,
  ArrowSquareDown: () => ArrowSquareDown,
  ArrowSquareFromDown: () => ArrowSquareFromDown,
  ArrowSquareFromLeft: () => ArrowSquareFromLeft,
  ArrowSquareFromRight: () => ArrowSquareFromRight,
  ArrowSquareFromUp: () => ArrowSquareFromUp,
  ArrowSquareLeft: () => ArrowSquareLeft,
  ArrowSquareLeftDown: () => ArrowSquareLeftDown,
  ArrowSquareLeftUp: () => ArrowSquareLeftUp,
  ArrowSquareRight: () => ArrowSquareRight,
  ArrowSquareRightDown: () => ArrowSquareRightDown,
  ArrowSquareRightUp: () => ArrowSquareRightUp,
  ArrowSquareToDown: () => ArrowSquareToDown,
  ArrowSquareToLeft: () => ArrowSquareToLeft,
  ArrowSquareToRight: () => ArrowSquareToRight,
  ArrowSquareToUp: () => ArrowSquareToUp,
  ArrowSquareUp: () => ArrowSquareUp,
  ArrowSwap: () => ArrowSwap,
  ArrowUUpLeft: () => ArrowUUpLeft,
  ArrowUUpRight: () => ArrowUUpRight,
  ArrowUp: () => ArrowUp,
  ArrowsBothHorizontal: () => ArrowsBothHorizontal,
  ArrowsBothVertical: () => ArrowsBothVertical,
  ArrowsCcw: () => ArrowsCcw,
  ArrowsCcwAngular: () => ArrowsCcwAngular,
  ArrowsContract: () => ArrowsContract,
  ArrowsContractSimple: () => ArrowsContractSimple,
  ArrowsCw: () => ArrowsCw,
  ArrowsDownUp: () => ArrowsDownUp,
  ArrowsExpand: () => ArrowsExpand,
  ArrowsExpandSimple: () => ArrowsExpandSimple,
  ArrowsLeftRight: () => ArrowsLeftRight,
  ArrowsOutCardinal: () => ArrowsOutCardinal,
  Asterisk: () => Asterisk,
  At: () => At,
  Atom: () => Atom,
  Bandaid: () => Bandaid,
  Banknote: () => Banknote,
  BanknotesStack: () => BanknotesStack,
  Barbell: () => Barbell,
  Basketball: () => Basketball,
  BeachUmbrella: () => BeachUmbrella,
  Beaker: () => Beaker,
  BeakerStop: () => BeakerStop,
  Beehouse: () => Beehouse,
  Bell: () => Bell,
  BellDot: () => BellDot,
  BellSlash: () => BellSlash,
  Binary: () => Binary,
  Binoculars: () => Binoculars,
  Bluetooth: () => Bluetooth,
  BoardKanban: () => BoardKanban,
  Book: () => Book,
  BookOpen: () => BookOpen,
  Bookmark: () => Bookmark,
  Books: () => Books,
  Bowtie: () => Bowtie,
  Bracket: () => Bracket,
  BracketDot: () => BracketDot,
  BracketError: () => BracketError,
  BracketsCurly: () => BracketsCurly,
  BracketsSquare: () => BracketsSquare,
  Brain: () => Brain,
  BrainHourglass: () => BrainHourglass,
  BrainSimple: () => BrainSimple,
  BrainSimplest: () => BrainSimplest,
  BrainSlash: () => BrainSlash,
  Briefcase: () => Briefcase,
  Browser: () => Browser,
  Browsers: () => Browsers,
  Brush: () => Brush,
  Bug: () => Bug,
  Bugbot: () => Bugbot,
  Building: () => Building,
  Buildings: () => Buildings,
  Bullseye: () => Bullseye,
  Calculator: () => Calculator,
  Calendar: () => Calendar,
  CalendarHourglass: () => CalendarHourglass,
  Camera: () => Camera,
  Car: () => Car,
  Cardholder: () => Cardholder,
  Castle: () => Castle,
  Cd: () => Cd,
  ChartBars: () => ChartBars,
  ChartLine: () => ChartLine,
  ChartPie: () => ChartPie,
  ChartPyramid: () => ChartPyramid,
  ChartScatter: () => ChartScatter,
  ChatBubble: () => ChatBubble,
  ChatBubbleChevronsLeftRight: () => ChatBubbleChevronsLeftRight,
  ChatBubbleEllipsis: () => ChatBubbleEllipsis,
  ChatBubbleExclamation: () => ChatBubbleExclamation,
  ChatBubblePencil: () => ChatBubblePencil,
  ChatBubbleQuestion: () => ChatBubbleQuestion,
  ChatBubbles: () => ChatBubbles,
  ChatBubblesGrid: () => ChatBubblesGrid,
  Check: () => Check,
  CheckCircle: () => CheckCircle,
  CheckSmall: () => CheckSmall,
  CheckSquare: () => CheckSquare,
  Checks: () => Checks,
  ChefHat: () => ChefHat,
  ChessKing: () => ChessKing,
  ChessTower: () => ChessTower,
  ChevronCircleDown: () => ChevronCircleDown,
  ChevronCircleLeft: () => ChevronCircleLeft,
  ChevronCircleRight: () => ChevronCircleRight,
  ChevronCircleUp: () => ChevronCircleUp,
  ChevronDown: () => ChevronDown,
  ChevronDownMedium: () => ChevronDownMedium,
  ChevronDownSmall: () => ChevronDownSmall,
  ChevronLeft: () => ChevronLeft,
  ChevronLeftMedium: () => ChevronLeftMedium,
  ChevronLeftSmall: () => ChevronLeftSmall,
  ChevronRight: () => ChevronRight,
  ChevronRightMedium: () => ChevronRightMedium,
  ChevronRightSmall: () => ChevronRightSmall,
  ChevronUp: () => ChevronUp,
  ChevronUpDownMedium: () => ChevronUpDownMedium,
  ChevronUpDownSmall: () => ChevronUpDownSmall,
  ChevronUpMedium: () => ChevronUpMedium,
  ChevronUpSmall: () => ChevronUpSmall,
  ChevronsDown: () => ChevronsDown,
  ChevronsDownUp: () => ChevronsDownUp,
  ChevronsLeft: () => ChevronsLeft,
  ChevronsLeftRight: () => ChevronsLeftRight,
  ChevronsRight: () => ChevronsRight,
  ChevronsRightDottedLeft: () => ChevronsRightDottedLeft,
  ChevronsUp: () => ChevronsUp,
  ChevronsUpDown: () => ChevronsUpDown,
  Chip: () => Chip,
  ChipSimple: () => ChipSimple,
  Circle: () => Circle,
  CircleCircle: () => CircleCircle,
  CircleDashed: () => CircleDashed,
  Circles: () => Circles,
  CirclesCheck: () => CirclesCheck,
  Clipboard: () => Clipboard,
  Clock: () => Clock,
  Clone: () => Clone,
  Close: () => Close,
  Cloud: () => Cloud,
  CloudArrowDown: () => CloudArrowDown,
  CloudArrowUp: () => CloudArrowUp,
  Code: () => Code,
  CodeSimple: () => CodeSimple,
  Cog: () => Cog,
  Collection: () => Collection,
  CollectionPlus: () => CollectionPlus,
  ColorMode: () => ColorMode,
  Command: () => Command,
  Comment: () => Comment,
  CommentDashed: () => CommentDashed,
  CommentDot: () => CommentDot,
  Comments: () => Comments,
  Compass: () => Compass,
  CompassCheck: () => CompassCheck,
  CompassDot: () => CompassDot,
  Cookie: () => Cookie,
  Copy: () => Copy,
  CornersIn: () => CornersIn,
  CornersOut: () => CornersOut,
  CornersOutCheck: () => CornersOutCheck,
  CornersOutSparkle: () => CornersOutSparkle,
  CostHigh: () => CostHigh,
  CostLow: () => CostLow,
  CostMedium: () => CostMedium,
  CreditCard: () => CreditCard,
  CrossMedical: () => CrossMedical,
  Crosshair: () => Crosshair,
  Crown: () => Crown,
  CrystalBall: () => CrystalBall,
  Cube: () => Cube,
  CubeCoordinates: () => CubeCoordinates,
  CubeNodes: () => CubeNodes,
  CubeTransparent: () => CubeTransparent,
  CurrencyBtc: () => CurrencyBtc,
  CurrencyDollar: () => CurrencyDollar,
  CurrencyEth: () => CurrencyEth,
  CursorText: () => CursorText,
  Cutlery: () => Cutlery,
  Cylinder: () => Cylinder,
  Dashboard: () => Dashboard,
  Database: () => Database,
  DatabaseNetwork: () => DatabaseNetwork,
  DebugRestart: () => DebugRestart,
  DebugStart: () => DebugStart,
  DebugStop: () => DebugStop,
  DeckchairUmbrella: () => DeckchairUmbrella,
  DeviceCamera: () => DeviceCamera,
  DeviceCameraVideo: () => DeviceCameraVideo,
  Diagram: () => Diagram,
  Diff: () => Diff,
  DiffAdded: () => DiffAdded,
  DiffIgnored: () => DiffIgnored,
  DiffModified: () => DiffModified,
  DiffMultiple: () => DiffMultiple,
  DiffRemoved: () => DiffRemoved,
  DiffRenamed: () => DiffRenamed,
  DiffSingle: () => DiffSingle,
  DiffSingleArrowRightUp: () => DiffSingleArrowRightUp,
  DiffSingleDot: () => DiffSingleDot,
  Discard: () => Discard,
  Display: () => Display,
  DisplayCheck: () => DisplayCheck,
  DisplayCircle: () => DisplayCircle,
  DisplayConnect: () => DisplayConnect,
  DisplayPlay: () => DisplayPlay,
  DisplayWaves: () => DisplayWaves,
  Displays: () => Displays,
  Dot: () => Dot,
  Dots3Horizontal: () => Dots3Horizontal,
  Dots3Vertical: () => Dots3Vertical,
  Drop: () => Drop,
  Easel: () => Easel,
  Edit: () => Edit,
  Elephant: () => Elephant,
  EnvelopeOpen: () => EnvelopeOpen,
  Eraser: () => Eraser,
  Error: () => Error,
  ExclamationCircle: () => ExclamationCircle,
  ExclamationTriangle: () => ExclamationTriangle,
  ExecutionParallel: () => ExecutionParallel,
  ExecutionSequential: () => ExecutionSequential,
  Extensions: () => Extensions,
  Eye: () => Eye,
  EyeClosed: () => EyeClosed,
  EyeSlash: () => EyeSlash,
  FastBackward: () => FastBackward,
  FastForward: () => FastForward,
  File: () => File,
  FileAdd: () => FileAdd,
  FileArrowRightUp: () => FileArrowRightUp,
  FileChevronsLeftRight: () => FileChevronsLeftRight,
  FileImage: () => FileImage,
  FileList: () => FileList,
  FileLock: () => FileLock,
  FilePdf: () => FilePdf,
  FileText: () => FileText,
  FileTypeAdobeIllustrator: () => FileTypeAdobeIllustrator,
  FileTypeAdobePhotoshop: () => FileTypeAdobePhotoshop,
  FileTypeBabel: () => FileTypeBabel,
  FileTypeBazel: () => FileTypeBazel,
  FileTypeBevy: () => FileTypeBevy,
  FileTypeBicep: () => FileTypeBicep,
  FileTypeBiomejs: () => FileTypeBiomejs,
  FileTypeBower: () => FileTypeBower,
  FileTypeBun: () => FileTypeBun,
  FileTypeCPlusPlus: () => FileTypeCPlusPlus,
  FileTypeCSharp: () => FileTypeCSharp,
  FileTypeClojure: () => FileTypeClojure,
  FileTypeCrystal: () => FileTypeCrystal,
  FileTypeCuda: () => FileTypeCuda,
  FileTypeDart: () => FileTypeDart,
  FileTypeDocker: () => FileTypeDocker,
  FileTypeEjs: () => FileTypeEjs,
  FileTypeElixir: () => FileTypeElixir,
  FileTypeEslint: () => FileTypeEslint,
  FileTypeFSharp: () => FileTypeFSharp,
  FileTypeFirebase: () => FileTypeFirebase,
  FileTypeGeckodriver: () => FileTypeGeckodriver,
  FileTypeGitMeta: () => FileTypeGitMeta,
  FileTypeGo: () => FileTypeGo,
  FileTypeGodot: () => FileTypeGodot,
  FileTypeGrails: () => FileTypeGrails,
  FileTypeGraphql: () => FileTypeGraphql,
  FileTypeGroovy: () => FileTypeGroovy,
  FileTypeGrunt: () => FileTypeGrunt,
  FileTypeGulp: () => FileTypeGulp,
  FileTypeHaml: () => FileTypeHaml,
  FileTypeHandlebars: () => FileTypeHandlebars,
  FileTypeHaskell: () => FileTypeHaskell,
  FileTypeIonic: () => FileTypeIonic,
  FileTypeJava: () => FileTypeJava,
  FileTypeJavascript: () => FileTypeJavascript,
  FileTypeJulia: () => FileTypeJulia,
  FileTypeJupyter: () => FileTypeJupyter,
  FileTypeKarma: () => FileTypeKarma,
  FileTypeKotlin: () => FileTypeKotlin,
  FileTypeLatex: () => FileTypeLatex,
  FileTypeLiquid: () => FileTypeLiquid,
  FileTypeMaven: () => FileTypeMaven,
  FileTypeMustache: () => FileTypeMustache,
  FileTypeNpm: () => FileTypeNpm,
  FileTypeNunjucks: () => FileTypeNunjucks,
  FileTypeOcaml: () => FileTypeOcaml,
  FileTypeOdata: () => FileTypeOdata,
  FileTypePdf: () => FileTypePdf,
  FileTypePerl: () => FileTypePerl,
  FileTypePlatformio: () => FileTypePlatformio,
  FileTypePowershell: () => FileTypePowershell,
  FileTypePrettier: () => FileTypePrettier,
  FileTypePrisma: () => FileTypePrisma,
  FileTypeProlog: () => FileTypeProlog,
  FileTypePuppet: () => FileTypePuppet,
  FileTypePython: () => FileTypePython,
  FileTypeReason: () => FileTypeReason,
  FileTypeRescript: () => FileTypeRescript,
  FileTypeRollup: () => FileTypeRollup,
  FileTypeRust: () => FileTypeRust,
  FileTypeSass: () => FileTypeSass,
  FileTypeSbt: () => FileTypeSbt,
  FileTypeScala: () => FileTypeScala,
  FileTypeSlim: () => FileTypeSlim,
  FileTypeStylus: () => FileTypeStylus,
  FileTypeSublime: () => FileTypeSublime,
  FileTypeSvelte: () => FileTypeSvelte,
  FileTypeSwift: () => FileTypeSwift,
  FileTypeTerraform: () => FileTypeTerraform,
  FileTypeTypescript: () => FileTypeTypescript,
  FileTypeVala: () => FileTypeVala,
  FileTypeVite: () => FileTypeVite,
  FileTypeVsc: () => FileTypeVsc,
  FileTypeVue: () => FileTypeVue,
  FileTypeWebAssembly: () => FileTypeWebAssembly,
  FileTypeWebpack: () => FileTypeWebpack,
  FileTypeWindows: () => FileTypeWindows,
  FileTypeYarn: () => FileTypeYarn,
  FileTypeZig: () => FileTypeZig,
  Files: () => Files,
  FilmReel: () => FilmReel,
  FilmStrip: () => FilmStrip,
  Filter: () => Filter,
  FilterSimple: () => FilterSimple,
  Flag: () => Flag,
  FlagHill: () => FlagHill,
  Flame: () => Flame,
  FloppyDisc: () => FloppyDisc,
  FoldDashed: () => FoldDashed,
  Folder: () => Folder,
  FolderArrowRightUp: () => FolderArrowRightUp,
  FolderCheck: () => FolderCheck,
  FolderDashed: () => FolderDashed,
  FolderLibrary: () => FolderLibrary,
  FolderOpen: () => FolderOpen,
  FolderPlus: () => FolderPlus,
  Folders: () => Folders,
  Fork: () => Fork,
  GameController: () => GameController,
  GameControllerRetro: () => GameControllerRetro,
  Gauge: () => Gauge,
  Gem: () => Gem,
  Gift: () => Gift,
  GitBranch: () => GitBranch,
  GitCommit: () => GitCommit,
  GitCommitHorizontal: () => GitCommitHorizontal,
  GitCompare: () => GitCompare,
  GitFetch: () => GitFetch,
  GitFork: () => GitFork,
  GitMerge: () => GitMerge,
  GitPull: () => GitPull,
  GitPullRequest: () => GitPullRequest,
  GitPullRequestClosed: () => GitPullRequestClosed,
  GitPullRequestCreate: () => GitPullRequestCreate,
  GitPullRequestDone: () => GitPullRequestDone,
  GitPullRequestDraft: () => GitPullRequestDraft,
  GitPush: () => GitPush,
  Globe: () => Globe,
  GraduationCap: () => GraduationCap,
  Graph: () => Graph,
  GraphLine: () => GraphLine,
  GraphScatter: () => GraphScatter,
  Grid: () => Grid,
  GridPlus: () => GridPlus,
  GridSparkle: () => GridSparkle,
  Gripper: () => Gripper,
  Hamburger: () => Hamburger,
  Hammer: () => Hammer,
  Hash: () => Hash,
  Hat: () => Hat,
  Headphones: () => Headphones,
  Headset: () => Headset,
  Heart: () => Heart,
  Hexagon: () => Hexagon,
  History: () => History,
  Hourglass: () => Hourglass,
  House: () => House,
  ICircle: () => ICircle,
  Image: () => Image,
  ImageSquare: () => ImageSquare,
  Inbox: () => Inbox,
  Infinity: () => Infinity,
  Inspect: () => Inspect,
  Issue: () => Issue,
  IssueClosed: () => IssueClosed,
  IssueDraft: () => IssueDraft,
  Joystick: () => Joystick,
  Json: () => Json,
  Key: () => Key,
  Keyboard: () => Keyboard,
  KeyboardTab: () => KeyboardTab,
  Laptop: () => Laptop,
  Layers: () => Layers,
  LayoutBento: () => LayoutBento,
  LayoutDialog: () => LayoutDialog,
  LayoutEmpty: () => LayoutEmpty,
  LayoutFloatingWindow: () => LayoutFloatingWindow,
  LayoutPanelBottom: () => LayoutPanelBottom,
  LayoutPanelBottomDock: () => LayoutPanelBottomDock,
  LayoutPanelBottomOn: () => LayoutPanelBottomOn,
  LayoutPanelBottomUndock: () => LayoutPanelBottomUndock,
  LayoutSidebarLeft: () => LayoutSidebarLeft,
  LayoutSidebarLeftDock: () => LayoutSidebarLeftDock,
  LayoutSidebarLeftOn: () => LayoutSidebarLeftOn,
  LayoutSidebarLeftUndock: () => LayoutSidebarLeftUndock,
  LayoutSidebarRight: () => LayoutSidebarRight,
  LayoutSidebarRightDock: () => LayoutSidebarRightDock,
  LayoutSidebarRightOn: () => LayoutSidebarRightOn,
  LayoutSidebarRightUndock: () => LayoutSidebarRightUndock,
  LayoutSplitHorizontal: () => LayoutSplitHorizontal,
  LayoutSplitHorizontalDashed: () => LayoutSplitHorizontalDashed,
  LayoutSplitHorizontalRightDock: () => LayoutSplitHorizontalRightDock,
  LayoutSplitHorizontalRightUndock: () => LayoutSplitHorizontalRightUndock,
  LayoutSplitVertical: () => LayoutSplitVertical,
  Leaf: () => Leaf,
  Lego: () => Lego,
  Library: () => Library,
  Lightbulb: () => Lightbulb,
  LightbulbSparkle: () => LightbulbSparkle,
  Lightning: () => Lightning,
  Link: () => Link,
  LinkExternal: () => LinkExternal,
  ListBullets: () => ListBullets,
  ListChecks: () => ListChecks,
  ListOrdered: () => ListOrdered,
  ListTodo: () => ListTodo,
  ListTodoSubtask: () => ListTodoSubtask,
  ListX: () => ListX,
  LockLocked: () => LockLocked,
  LockUnlocked: () => LockUnlocked,
  MacMini: () => MacMini,
  MagicWand: () => MagicWand,
  Magnet: () => Magnet,
  MagnifyingGlass: () => MagnifyingGlass,
  MagnifyingGlassFuzzy: () => MagnifyingGlassFuzzy,
  MagnifyingGlassMinus: () => MagnifyingGlassMinus,
  MagnifyingGlassPlus: () => MagnifyingGlassPlus,
  MagnifyingGlassSlashCircle: () => MagnifyingGlassSlashCircle,
  MagnifyingGlassSparkle: () => MagnifyingGlassSparkle,
  Mail: () => Mail,
  Map: () => Map,
  MapPin: () => MapPin,
  Markdown: () => Markdown,
  MaskHappy: () => MaskHappy,
  MasksHappy: () => MasksHappy,
  Mcp: () => Mcp,
  Megaphone: () => Megaphone,
  Mention: () => Mention,
  Menu: () => Menu,
  Merge: () => Merge,
  Mic: () => Mic,
  Minus: () => Minus,
  MinusCircle: () => MinusCircle,
  MinusSmall: () => MinusSmall,
  Mobile: () => Mobile,
  Moon: () => Moon,
  MoonSparkle: () => MoonSparkle,
  MoonZ: () => MoonZ,
  Music: () => Music,
  Mute: () => Mute,
  Newspaper: () => Newspaper,
  Note: () => Note,
  OneCircle: () => OneCircle,
  Organization: () => Organization,
  Owl: () => Owl,
  Package: () => Package,
  PackageZipper: () => PackageZipper,
  PaintRoller: () => PaintRoller,
  Palette: () => Palette,
  Paperclip: () => Paperclip,
  Paperplane: () => Paperplane,
  Paragraph: () => Paragraph,
  Pass: () => Pass,
  Pause: () => Pause,
  PauseCircle: () => PauseCircle,
  Paw: () => Paw,
  PenNib: () => PenNib,
  PencilSquare: () => PencilSquare,
  Pentagon: () => Pentagon,
  People3: () => People3,
  Percent: () => Percent,
  Person: () => Person,
  PersonChatBubble: () => PersonChatBubble,
  PersonPlus: () => PersonPlus,
  Piano: () => Piano,
  Pilcrow: () => Pilcrow,
  Pin: () => Pin,
  PinSlash: () => PinSlash,
  Pipe: () => Pipe,
  Plan: () => Plan,
  Plane: () => Plane,
  Play: () => Play,
  PlayBug: () => PlayBug,
  PlayCircle: () => PlayCircle,
  PlaySlow: () => PlaySlow,
  PlaySuperFast: () => PlaySuperFast,
  PlaybackLoop: () => PlaybackLoop,
  PlaysBug: () => PlaysBug,
  Plug: () => Plug,
  PlugSlash: () => PlugSlash,
  Plus: () => Plus,
  PlusCircle: () => PlusCircle,
  PlusMinus: () => PlusMinus,
  PointerArrow: () => PointerArrow,
  Pug: () => Pug,
  Pulse: () => Pulse,
  PuzzlePiece: () => PuzzlePiece,
  Question: () => Question,
  QuestionCircle: () => QuestionCircle,
  Quote: () => Quote,
  Radar: () => Radar,
  RadioTower: () => RadioTower,
  RectMagnifyingGlass: () => RectMagnifyingGlass,
  Regex: () => Regex,
  RemoteControl: () => RemoteControl,
  Return: () => Return,
  Review: () => Review,
  Robot: () => Robot,
  Rocket: () => Rocket,
  RockingChair: () => RockingChair,
  Rss: () => Rss,
  Ruler: () => Ruler,
  Satellite: () => Satellite,
  Scales: () => Scales,
  Seal: () => Seal,
  Server: () => Server,
  Servers: () => Servers,
  ShapesSquareCircle: () => ShapesSquareCircle,
  Share: () => Share,
  Shield: () => Shield,
  ShieldCheck: () => ShieldCheck,
  ShieldQuestion: () => ShieldQuestion,
  ShieldX: () => ShieldX,
  ShoeFast: () => ShoeFast,
  ShoppingBag: () => ShoppingBag,
  ShoppingBasket: () => ShoppingBasket,
  Signal: () => Signal,
  SlashCircle: () => SlashCircle,
  Sliders: () => Sliders,
  Smartwatch: () => Smartwatch,
  SmileyHappy: () => SmileyHappy,
  SmileyHappySquare: () => SmileyHappySquare,
  SmileyNeutral: () => SmileyNeutral,
  SmileyPlus: () => SmileyPlus,
  SmileySad: () => SmileySad,
  Snowflake: () => Snowflake,
  SoccerBall: () => SoccerBall,
  SortAscending: () => SortAscending,
  SortDescending: () => SortDescending,
  SpeakerHifi: () => SpeakerHifi,
  Spinner: () => Spinner,
  Split: () => Split,
  Sprint: () => Sprint,
  Square: () => Square,
  SquareDashed: () => SquareDashed,
  SquareDot: () => SquareDot,
  Squares: () => Squares,
  SquaresMinus: () => SquaresMinus,
  SquaresPlus: () => SquaresPlus,
  SquaresX: () => SquaresX,
  Star: () => Star,
  StarFull: () => StarFull,
  Stop: () => Stop,
  StopCircle: () => StopCircle,
  Stopwatch: () => Stopwatch,
  Storefront: () => Storefront,
  Sun: () => Sun,
  Swatches: () => Swatches,
  TShirt: () => TShirt,
  Table: () => Table,
  Tabs: () => Tabs,
  Tag: () => Tag,
  TagsChevronDown: () => TagsChevronDown,
  TagsChevronLeft: () => TagsChevronLeft,
  TagsChevronRight: () => TagsChevronRight,
  TagsChevronUp: () => TagsChevronUp,
  Terminal: () => Terminal,
  TerminalRectangle: () => TerminalRectangle,
  TextAa: () => TextAa,
  TextAb: () => TextAb,
  TextB: () => TextB,
  TextC: () => TextC,
  TextD: () => TextD,
  TextItalic: () => TextItalic,
  TextJ: () => TextJ,
  TextR: () => TextR,
  TextS: () => TextS,
  TextStrikethrough: () => TextStrikethrough,
  TextT: () => TextT,
  TextTSquare: () => TextTSquare,
  TextTt: () => TextTt,
  TextY: () => TextY,
  ThinkingHigh: () => ThinkingHigh,
  ThinkingLow: () => ThinkingLow,
  ThinkingMedium: () => ThinkingMedium,
  ThreadsParallel: () => ThreadsParallel,
  ThreadsSingle: () => ThreadsSingle,
  ThreeBars: () => ThreeBars,
  ThumbsDown: () => ThumbsDown,
  ThumbsUp: () => ThumbsUp,
  TrafficCone: () => TrafficCone,
  Trash: () => Trash,
  Tray: () => Tray,
  TreasureChest: () => TreasureChest,
  TrendingDown: () => TrendingDown,
  TrendingUp: () => TrendingUp,
  TriangleSmallDown: () => TriangleSmallDown,
  TriangleSmallLeft: () => TriangleSmallLeft,
  TriangleSmallRight: () => TriangleSmallRight,
  TriangleSmallUp: () => TriangleSmallUp,
  Twig: () => Twig,
  UnfoldDashed: () => UnfoldDashed,
  Unmute: () => Unmute,
  Unverified: () => Unverified,
  Vault: () => Vault,
  Verified: () => Verified,
  Versions: () => Versions,
  Vm: () => Vm,
  Vr: () => Vr,
  VrHeadset: () => VrHeadset,
  VrHeadsetHead: () => VrHeadsetHead,
  Wallet: () => Wallet,
  Warning: () => Warning,
  Watch: () => Watch,
  Waveform: () => Waveform,
  WholeWord: () => WholeWord,
  Window: () => Window,
  Windows: () => Windows,
  Wrench: () => Wrench,
  XCircle: () => XCircle,
  Yarn: () => Yarn,
  Zipper: () => Zipper,
  ZoomIn: () => ZoomIn,
  ZoomOut: () => ZoomOut,
  Zzz: () => Zzz
});
var Account = /* @__PURE__ */ createStrokeIcon("account", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <circle cx="8" cy="8" r="7.01"/> <circle cx="8" cy="6" r="2"/> <path d="M4.32 13.87V10.85C4.32 10.62 4.55 10.51 5.01 10.51H10.99C11.45 10.51 11.68 10.62 11.68 10.85V13.79"/> </g>');
var Add = /* @__PURE__ */ createStrokeIcon("add", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 2.03V13.97M2.03 8H13.97"/> </g>');
var AgentCircle = /* @__PURE__ */ createStrokeIcon("agent-circle", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <circle cx="8" cy="8" r="7.01"/> <path d="M4.45 5.71H11.55A0.1 0.1 0 0 1 11.64 5.86L8.11 11.97A0.1 0.1 0 0 1 7.92 11.92V8.07A0.25 0.25 0 0 0 7.8 7.85L4.4 5.89A0.1 0.1 0 0 1 4.45 5.71Z"/> </g>');
var AgentLock = /* @__PURE__ */ createStrokeIcon("agent-lock", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.45 7.01L13.55 7.01A0.95 0.95 0 0 1 14.51 7.97L14.51 13.55A0.95 0.95 0 0 1 13.55 14.51L2.45 14.51A0.95 0.95 0 0 1 1.49 13.55L1.49 7.97A0.95 0.95 0 0 1 2.45 7.01Z"/> <path d="M4.49 7.01L4.49 4.97A3.51 3.51 0 0 1 11.51 4.97L11.51 7.01"/> <path d="M6 9.75L6 11.77"/> <path d="M10 9.75L10 11.77"/> </g>');
var AgentSquare = /* @__PURE__ */ createStrokeIcon("agent-square", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <rect x="1.49" y="1.49" width="13.02" height="13.02" rx="1.49"/> <path d="M4.56 5.18H11.65A0.1 0.1 0 0 1 11.74 5.33L8.19 11.48A0.1 0.1 0 0 1 8 11.43V7.52A0.25 0.25 0 0 0 7.88 7.31L4.51 5.36A0.1 0.1 0 0 1 4.56 5.18Z"/> </g>');
var Agent = /* @__PURE__ */ createStrokeIcon("agent", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.31 3.01H14.43A0.27 0.27 0 0 1 14.67 3.42L8.13 14.73A0.27 0.27 0 0 1 7.63 14.6V7.46A0.44 0.44 0 0 0 7.41 7.08L1.18 3.48A0.25 0.25 0 0 1 1.31 3.01Z"/> </g>');
var AgentsSwarm = /* @__PURE__ */ createStrokeIcon("agents-swarm", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M6.51 1.24C6.74 1.18 6.82 1.26 6.76 1.49L5.36 6.52C5.3 6.75 5.22 6.75 5.13 6.54L4.14 4.37C4.05 4.16 3.89 4 3.68 3.9L1.53 2.85C1.32 2.75 1.32 2.67 1.55 2.61L6.51 1.24Z"/> <path d="M14.51 1.24C14.74 1.18 14.82 1.26 14.76 1.49L13.36 6.52C13.3 6.75 13.22 6.75 13.13 6.54L12.14 4.37C12.05 4.16 11.89 4 11.68 3.9L9.53 2.85C9.32 2.75 9.32 2.67 9.55 2.61L14.51 1.24Z"/> <path d="M6.51 9.24C6.74 9.18 6.82 9.26 6.76 9.49L5.36 14.52C5.3 14.75 5.22 14.75 5.13 14.54L4.14 12.37C4.05 12.16 3.89 12 3.68 11.9L1.53 10.85C1.32 10.75 1.32 10.67 1.55 10.61L6.51 9.24Z"/> <path d="M14.51 9.24C14.74 9.18 14.82 9.26 14.76 9.49L13.36 14.52C13.3 14.75 13.22 14.75 13.13 14.54L12.14 12.37C12.05 12.16 11.89 12 11.68 11.9L9.53 10.85C9.32 10.75 9.32 10.67 9.55 10.61L14.51 9.24Z"/> </g>');
var Agents = /* @__PURE__ */ createStrokeIcon("agents", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M5.97 3.49H14.92A0.2 0.2 0 0 1 15.09 3.79L10.7 11.38"/> <path d="M1.21 6.03H10.41A0.2 0.2 0 0 1 10.58 6.33L5.98 14.3A0.19 0.19 0 0 1 5.63 14.2V9.16A0.3 0.3 0 0 0 5.48 8.9L1.11 6.38A0.19 0.19 0 0 1 1.21 6.03Z"/> </g>');
var AlarmClock = /* @__PURE__ */ createStrokeIcon("alarm-clock", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <circle cx="8" cy="8.75" r="6"/> <path d="M8 6.05V8.75H5.25"/> <path d="M2.57 6.2C2.15 6.01 1.79 5.71 1.52 5.34C1.24 4.97 1.07 4.53 1.01 4.07C0.94 3.62 1 3.15 1.16 2.72C1.33 2.29 1.6 1.91 1.95 1.61C2.3 1.31 2.73 1.11 3.18 1.01C3.63 0.92 4.1 0.94 4.54 1.08C4.98 1.21 5.38 1.46 5.7 1.79C6.02 2.12 6.26 2.53 6.38 2.97"/> <path d="M13.43 6.2C13.85 6.01 14.21 5.71 14.48 5.34C14.76 4.97 14.93 4.53 14.99 4.07C15.06 3.62 15 3.15 14.84 2.72C14.67 2.29 14.4 1.91 14.05 1.61C13.7 1.31 13.27 1.11 12.82 1.01C12.37 0.92 11.9 0.94 11.46 1.08C11.02 1.21 10.62 1.46 10.3 1.79C9.98 2.12 9.74 2.53 9.62 2.97"/> <path d="M3.1 13.1L1.25 14.75M12.9 13.1L14.75 14.75"/> </g>');
var Archive = /* @__PURE__ */ createStrokeIcon("archive", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <rect x="1.25" y="2" width="13.5" height="3.4" rx="0.6"/> <path d="M2.24 6.13V12.6C2.24 12.97 2.39 13.33 2.65 13.59C2.91 13.85 3.27 14 3.64 14H12.36C12.73 14 13.09 13.85 13.35 13.59C13.61 13.33 13.76 12.97 13.76 12.6V6.13"/> <path d="M6.03 8.51H9.97"/> </g>');
var ArmyBase = /* @__PURE__ */ createStrokeIcon("army-base", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 0.9V6.9"/> <path d="M8 0.9L11.99 2.82L8.09 5.21"/> <path d="M2.51 15V13.01C2.51 9.75 4.75 7.49 8 7.49C11.25 7.49 13.49 9.75 13.49 13.01V15H2.51Z"/> <path d="M8 15V12.05"/> </g>');
var ArrowBlockDown = /* @__PURE__ */ createStrokeIcon("arrow-block-down", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M5 1.9C5 1.63 5.13 1.5 5.4 1.5H10.6C10.87 1.5 11 1.63 11 1.9V8.1C11 8.37 11.13 8.5 11.4 8.5H13.6C13.87 8.5 13.91 8.59 13.72 8.78L8.28 14.22C8.09 14.41 7.91 14.41 7.72 14.22L2.28 8.78C2.09 8.59 2.13 8.5 2.4 8.5H4.6C4.87 8.5 5 8.37 5 8.1V1.9Z"/> </g>');
var ArrowBlockLeft = /* @__PURE__ */ createStrokeIcon("arrow-block-left", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M14.1 5C14.37 5 14.5 5.13 14.5 5.4V10.6C14.5 10.87 14.37 11 14.1 11H7.9C7.63 11 7.5 11.13 7.5 11.4V13.6C7.5 13.87 7.41 13.91 7.22 13.72L1.78 8.28C1.59 8.09 1.59 7.91 1.78 7.72L7.22 2.28C7.41 2.09 7.5 2.13 7.5 2.4V4.6C7.5 4.87 7.63 5 7.9 5H14.1Z"/> </g>');
var ArrowBlockLineDown = /* @__PURE__ */ createStrokeIcon("arrow-block-line-down", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M5 1.5H11"/> <path d="M5 4.9C5 4.63 5.13 4.5 5.4 4.5H10.6C10.87 4.5 11 4.63 11 4.9V8.1C11 8.37 11.13 8.5 11.4 8.5H13.6C13.87 8.5 13.91 8.59 13.72 8.78L8.28 14.22C8.09 14.41 7.91 14.41 7.72 14.22L2.28 8.78C2.09 8.59 2.13 8.5 2.4 8.5H4.6C4.87 8.5 5 8.37 5 8.1V4.9Z"/> </g>');
var ArrowBlockLineLeft = /* @__PURE__ */ createStrokeIcon("arrow-block-line-left", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M14.5 5V11"/> <path d="M11.1 5C11.37 5 11.5 5.13 11.5 5.4V10.6C11.5 10.87 11.37 11 11.1 11H7.9C7.63 11 7.5 11.13 7.5 11.4V13.6C7.5 13.87 7.41 13.91 7.22 13.72L1.78 8.28C1.59 8.09 1.59 7.91 1.78 7.72L7.22 2.28C7.41 2.09 7.5 2.13 7.5 2.4V4.6C7.5 4.87 7.63 5 7.9 5H11.1Z"/> </g>');
var ArrowBlockLineRight = /* @__PURE__ */ createStrokeIcon("arrow-block-line-right", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.5 11V5"/> <path d="M4.9 11C4.63 11 4.5 10.87 4.5 10.6V5.4C4.5 5.13 4.63 5 4.9 5H8.1C8.37 5 8.5 4.87 8.5 4.6V2.4C8.5 2.13 8.59 2.09 8.78 2.28L14.22 7.72C14.41 7.91 14.41 8.09 14.22 8.28L8.78 13.72C8.59 13.91 8.5 13.87 8.5 13.6V11.4C8.5 11.13 8.37 11 8.1 11H4.9Z"/> </g>');
var ArrowBlockLineUp = /* @__PURE__ */ createStrokeIcon("arrow-block-line-up", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M11 14.5H5"/> <path d="M11 11.1C11 11.37 10.87 11.5 10.6 11.5H5.4C5.13 11.5 5 11.37 5 11.1V7.9C5 7.63 4.87 7.5 4.6 7.5H2.4C2.13 7.5 2.09 7.41 2.28 7.22L7.72 1.78C7.91 1.59 8.09 1.59 8.28 1.78L13.72 7.22C13.91 7.41 13.87 7.5 13.6 7.5H11.4C11.13 7.5 11 7.63 11 7.9V11.1Z"/> </g>');
var ArrowBlockRight = /* @__PURE__ */ createStrokeIcon("arrow-block-right", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.9 11C1.63 11 1.5 10.87 1.5 10.6V5.4C1.5 5.13 1.63 5 1.9 5H8.1C8.37 5 8.5 4.87 8.5 4.6V2.4C8.5 2.13 8.59 2.09 8.78 2.28L14.22 7.72C14.41 7.91 14.41 8.09 14.22 8.28L8.78 13.72C8.59 13.91 8.5 13.87 8.5 13.6V11.4C8.5 11.13 8.37 11 8.1 11H1.9Z"/> </g>');
var ArrowBlockUp = /* @__PURE__ */ createStrokeIcon("arrow-block-up", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M11 14.1C11 14.37 10.87 14.5 10.6 14.5H5.4C5.13 14.5 5 14.37 5 14.1V7.9C5 7.63 4.87 7.5 4.6 7.5H2.4C2.13 7.5 2.09 7.41 2.28 7.22L7.72 1.78C7.91 1.59 8.09 1.59 8.28 1.78L13.72 7.22C13.91 7.41 13.87 7.5 13.6 7.5H11.4C11.13 7.5 11 7.63 11 7.9V14.1Z"/> </g>');
var ArrowBracketFromDown = /* @__PURE__ */ createStrokeIcon("arrow-bracket-from-down", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.5 6.5V2.5C1.5 1.83 1.83 1.5 2.5 1.5H13.5C14.17 1.5 14.5 1.83 14.5 2.5V6.5"/> <path d="M8 6.05V13.17"/> <path d="M4 10.5L8 14.5L12 10.5"/> </g>');
var ArrowBracketFromLeft = /* @__PURE__ */ createStrokeIcon("arrow-bracket-from-left", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M9.5 1.5H13.5C14.17 1.5 14.5 1.83 14.5 2.5V13.5C14.5 14.17 14.17 14.5 13.5 14.5H9.5"/> <path d="M9.95 8H2.84"/> <path d="M5.5 4L1.5 8L5.5 12"/> </g>');
var ArrowBracketFromRight = /* @__PURE__ */ createStrokeIcon("arrow-bracket-from-right", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M6.5 14.5H2.5C1.83 14.5 1.5 14.17 1.5 13.5V2.5C1.5 1.83 1.83 1.5 2.5 1.5H6.5"/> <path d="M6.05 8H13.19"/> <path d="M10.5 12L14.5 8L10.5 4"/> </g>');
var ArrowBracketFromUpDashed = /* @__PURE__ */ createStrokeIcon("arrow-bracket-from-up-dashed", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M14.5 9.5V13.5C14.5 14.17 14.17 14.5 13.5 14.5H2.5C1.83 14.5 1.5 14.17 1.5 13.5V9.5"/> <path d="M12 5.5L8 1.5L4 5.5"/> <path d="M8 2.84V3.25M8 5.65V7.15M8 9.55V10.29"/> </g>');
var ArrowBracketFromUp = /* @__PURE__ */ createStrokeIcon("arrow-bracket-from-up", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M14.5 9.5V13.5C14.5 14.17 14.17 14.5 13.5 14.5H2.5C1.83 14.5 1.5 14.17 1.5 13.5V9.5"/> <path d="M8 9.95V2.91"/> <path d="M12 5.5L8 1.5L4 5.5"/> </g>');
var ArrowBracketToDown = /* @__PURE__ */ createStrokeIcon("arrow-bracket-to-down", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.5 9.5V13.5C1.5 14.17 1.83 14.5 2.5 14.5H13.5C14.17 14.5 14.5 14.17 14.5 13.5V9.5"/> <path d="M8 1V8.1"/> <path d="M4 5.5L8 9.5L12 5.5"/> </g>');
var ArrowBracketToLeft = /* @__PURE__ */ createStrokeIcon("arrow-bracket-to-left", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M6.5 1.5H2.5C1.83 1.5 1.5 1.83 1.5 2.5V13.5C1.5 14.17 1.83 14.5 2.5 14.5H6.5"/> <path d="M15 8L7.89 8"/> <path d="M10.5 4L6.5 8L10.5 12"/> </g>');
var ArrowBracketToRight = /* @__PURE__ */ createStrokeIcon("arrow-bracket-to-right", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M9.5 14.5H13.5C14.17 14.5 14.5 14.17 14.5 13.5V2.5C14.5 1.83 14.17 1.5 13.5 1.5H9.5"/> <path d="M1 8H8.12"/> <path d="M5.5 12L9.5 8L5.5 4"/> </g>');
var ArrowBracketToUp = /* @__PURE__ */ createStrokeIcon("arrow-bracket-to-up", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M14.5 6.5V2.5C14.5 1.83 14.17 1.5 13.5 1.5H2.5C1.83 1.5 1.5 1.83 1.5 2.5V6.5"/> <path d="M8 15V7.5"/> <path d="M12 10.5L8 6.5L4 10.5"/> </g>');
var ArrowCcw = /* @__PURE__ */ createStrokeIcon("arrow-ccw", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.59 11.13A6.25 6.25 0 1 0 2.72 4.64"/> <path d="M1.76 1.76V5.76H5.76"/> </g>');
var ArrowCircleDown = /* @__PURE__ */ createStrokeIcon("arrow-circle-down", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <circle cx="8" cy="8" r="7.01"/> <path d="M8 4.55V10.5"/> <path d="M5 8.5L8 11.5L11 8.5"/> </g>');
var ArrowCircleLeft = /* @__PURE__ */ createStrokeIcon("arrow-circle-left", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <circle cx="8" cy="8" r="7.01"/> <path d="M11.45 8H5.5"/> <path d="M7.5 5L4.5 8L7.5 11"/> </g>');
var ArrowCircleRight = /* @__PURE__ */ createStrokeIcon("arrow-circle-right", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <circle cx="8" cy="8" r="7.01"/> <path d="M4.55 8H10.5"/> <path d="M8.5 11L11.5 8L8.5 5"/> </g>');
var ArrowCircleUp = /* @__PURE__ */ createStrokeIcon("arrow-circle-up", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <circle cx="8" cy="8" r="7.01"/> <path d="M8 11.45V5.5"/> <path d="M11 7.5L8 4.5L5 7.5"/> </g>');
var ArrowCw = /* @__PURE__ */ createStrokeIcon("arrow-cw", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M13.41 11.13A6.25 6.25 0 1 1 13.28 4.64"/> <path d="M14.24 1.76V5.76H10.24"/> </g>');
var ArrowDown = /* @__PURE__ */ createStrokeIcon("arrow-down", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 2V12.5"/> <path d="M13.05 8.9L8 14L2.95 8.9"/> </g>');
var ArrowLeftDown = /* @__PURE__ */ createStrokeIcon("arrow-left-down", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M12.5 3.5L4.55 11.45"/> <path d="M3.5 5V12.5H11"/> </g>');
var ArrowLeftUp = /* @__PURE__ */ createStrokeIcon("arrow-left-up", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M12.5 12.5L4.55 4.55"/> <path d="M11 3.5H3.5V11"/> </g>');
var ArrowLeft = /* @__PURE__ */ createStrokeIcon("arrow-left", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M14 8H3.5"/> <path d="M7.1 13.05L2 8L7.1 2.95"/> </g>');
var ArrowRightDown = /* @__PURE__ */ createStrokeIcon("arrow-right-down", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M3.5 3.5L11.45 11.45"/> <path d="M5 12.5H12.5V5"/> </g>');
var ArrowRightUp = /* @__PURE__ */ createStrokeIcon("arrow-right-up", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M3.5 12.5L11.45 4.55"/> <path d="M12.5 11V3.5H5"/> </g>');
var ArrowRight = /* @__PURE__ */ createStrokeIcon("arrow-right", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2 8H12.5"/> <path d="M8.9 2.95L14 8L8.9 13.05"/> </g>');
var ArrowSquareDown = /* @__PURE__ */ createStrokeIcon("arrow-square-down", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <rect x="1.49" y="1.49" width="13.02" height="13.02" rx="1.49"/> <path d="M8 4.99V10.19"/> <path d="M5.25 8.27L8 11.01L10.75 8.27"/> </g>');
var ArrowSquareFromDown = /* @__PURE__ */ createStrokeIcon("arrow-square-from-down", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.03 8.99H2.5C1.83 8.99 1.49 8.65 1.49 7.98V2.5C1.49 1.83 1.83 1.49 2.5 1.49H13.5C14.17 1.49 14.51 1.83 14.51 2.5V7.98C14.51 8.65 14.17 8.99 13.5 8.99H11.97"/> <path d="M8 5.47V15.01"/> <path d="M4.99 12L8 15.01L11.01 12"/> </g>');
var ArrowSquareFromLeft = /* @__PURE__ */ createStrokeIcon("arrow-square-from-left", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M7.01 4.03V2.5C7.01 1.83 7.35 1.49 8.02 1.49H13.5C14.17 1.49 14.51 1.83 14.51 2.5V13.5C14.51 14.17 14.17 14.51 13.5 14.51H8.02C7.35 14.51 7.01 14.17 7.01 13.5V11.97"/> <path d="M10.53 8H0.99"/> <path d="M4 4.99L0.99 8L4 11.01"/> </g>');
var ArrowSquareFromRight = /* @__PURE__ */ createStrokeIcon("arrow-square-from-right", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8.99 11.97V13.5C8.99 14.17 8.65 14.51 7.98 14.51H2.5C1.83 14.51 1.49 14.17 1.49 13.5V2.5C1.49 1.83 1.83 1.49 2.5 1.49H7.98C8.65 1.49 8.99 1.83 8.99 2.5V4.03"/> <path d="M5.47 8H15.01"/> <path d="M12 11.01L15.01 8L12 4.99"/> </g>');
var ArrowSquareFromUp = /* @__PURE__ */ createStrokeIcon("arrow-square-from-up", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M11.97 7.01H13.5C14.17 7.01 14.51 7.35 14.51 8.02V13.5C14.51 14.17 14.17 14.51 13.5 14.51H2.5C1.83 14.51 1.49 14.17 1.49 13.5V8.02C1.49 7.35 1.83 7.01 2.5 7.01H4.03"/> <path d="M8 10.53V0.99"/> <path d="M11.01 4L8 0.99L4.99 4"/> </g>');
var ArrowSquareLeftDown = /* @__PURE__ */ createStrokeIcon("arrow-square-left-down", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <rect x="1.49" y="1.49" width="13.02" height="13.02" rx="1.49"/> <path d="M6 6V10H10"/> <path d="M10 6L6 10"/> </g>');
var ArrowSquareLeftUp = /* @__PURE__ */ createStrokeIcon("arrow-square-left-up", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <rect x="1.49" y="1.49" width="13.02" height="13.02" rx="1.49"/> <path d="M10 6H6V10"/> <path d="M10 10L6 6"/> </g>');
var ArrowSquareLeft = /* @__PURE__ */ createStrokeIcon("arrow-square-left", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <rect x="1.49" y="1.49" width="13.02" height="13.02" rx="1.49"/> <path d="M11.01 8H5.88"/> <path d="M7.73 5.25L4.99 8L7.73 10.75"/> </g>');
var ArrowSquareRightDown = /* @__PURE__ */ createStrokeIcon("arrow-square-right-down", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <rect x="1.49" y="1.49" width="13.02" height="13.02" rx="1.49"/> <path d="M6 10H10V6"/> <path d="M6 6L10 10"/> </g>');
var ArrowSquareRightUp = /* @__PURE__ */ createStrokeIcon("arrow-square-right-up", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <rect x="1.49" y="1.49" width="13.02" height="13.02" rx="1.49"/> <path d="M10 10V6H6"/> <path d="M6 10L10 6"/> </g>');
var ArrowSquareRight = /* @__PURE__ */ createStrokeIcon("arrow-square-right", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <rect x="1.49" y="1.49" width="13.02" height="13.02" rx="1.49"/> <path d="M4.99 8H10.12"/> <path d="M8.27 10.75L11.01 8L8.27 5.25"/> </g>');
var ArrowSquareToDown = /* @__PURE__ */ createStrokeIcon("arrow-square-to-down", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.03 4.51H2.76C1.91 4.51 1.49 4.93 1.49 5.78V13.23C1.49 14.08 1.92 14.51 2.77 14.51H13.23C14.08 14.51 14.51 14.08 14.51 13.23V5.78C14.51 4.93 14.09 4.51 13.24 4.51H11.97"/> <path d="M8 0.99V10"/> <path d="M4.99 8L8 11.01L11.01 8"/> </g>');
var ArrowSquareToLeft = /* @__PURE__ */ createStrokeIcon("arrow-square-to-left", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M11.49 4.03V2.76C11.49 1.91 11.07 1.49 10.22 1.49H2.77C1.92 1.49 1.49 1.92 1.49 2.77V13.23C1.49 14.08 1.92 14.51 2.77 14.51H10.22C11.07 14.51 11.49 14.09 11.49 13.24V11.97"/> <path d="M15.01 8H6.06"/> <path d="M8 4.99L4.99 8L8 11.01"/> </g>');
var ArrowSquareToRight = /* @__PURE__ */ createStrokeIcon("arrow-square-to-right", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.51 11.97V13.24C4.51 14.09 4.93 14.51 5.78 14.51H13.23C14.08 14.51 14.51 14.08 14.51 13.23V2.77C14.51 1.92 14.08 1.49 13.23 1.49H5.78C4.93 1.49 4.51 1.91 4.51 2.76V4.03"/> <path d="M0.99 8H9.91"/> <path d="M8 11.01L11.01 8L8 4.99"/> </g>');
var ArrowSquareToUp = /* @__PURE__ */ createStrokeIcon("arrow-square-to-up", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M11.97 11.49H13.24C14.09 11.49 14.51 11.07 14.51 10.22V2.77C14.51 1.92 14.08 1.49 13.23 1.49H2.77C1.92 1.49 1.49 1.92 1.49 2.77V10.22C1.49 11.07 1.91 11.49 2.76 11.49H4.03"/> <path d="M8 15.01V5.94"/> <path d="M11.01 8L8 4.99L4.99 8"/> </g>');
var ArrowSquareUp = /* @__PURE__ */ createStrokeIcon("arrow-square-up", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <rect x="1.49" y="1.49" width="13.02" height="13.02" rx="1.49"/> <path d="M8 11.01V5.88"/> <path d="M10.75 7.73L8 4.99L5.25 7.73"/> </g>');
var ArrowSwap = /* @__PURE__ */ createStrokeIcon("arrow-swap", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.51 7.49L0.99 11.04L4.51 14.53"/> <path d="M2.22 11.01H8.99"/> <path d="M11.49 8.51L15.01 4.96L11.49 1.47"/> <path d="M13.78 4.99H7.01"/> </g>');
var ArrowUUpLeft = /* @__PURE__ */ createStrokeIcon("arrow-u-up-left", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.51 2L1 5.49L4.51 8.98"/> <path d="M1 5.49H10.99A4 4 0 0 1 10.99 13.49H6.99"/> </g>');
var ArrowUUpRight = /* @__PURE__ */ createStrokeIcon("arrow-u-up-right", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M11.49 2L15 5.49L11.49 8.98"/> <path d="M15 5.49H5.01A4 4 0 0 0 5.01 13.49H9.01"/> </g>');
var ArrowUp = /* @__PURE__ */ createStrokeIcon("arrow-up", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 14V3.19"/> <path d="M2.95 7.1L8 2L13.05 7.1"/> </g>');
var ArrowsBothHorizontal = /* @__PURE__ */ createStrokeIcon("arrows-both-horizontal", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M0.99 8H15.01"/> <path d="M4 4.99L0.99 8L4 11.01"/> <path d="M12 4.99L15.01 8L12 11.01"/> </g>');
var ArrowsBothVertical = /* @__PURE__ */ createStrokeIcon("arrows-both-vertical", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 0.99V15.01"/> <path d="M11.01 4L8 0.99L4.99 4"/> <path d="M11.01 12L8 15.01L4.99 12"/> </g>');
var ArrowsCcwAngular = /* @__PURE__ */ createStrokeIcon("arrows-ccw-angular", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.49 7.52V11A1 1 0 0 0 2.49 12H12"/> <path d="M9.49 9.49L12 12L9.01 14.99"/> <path d="M14.51 8.48V5A1 1 0 0 0 13.51 4H4"/> <path d="M6.51 6.51L4 4L6.99 1.01"/> </g>');
var ArrowsCcw = /* @__PURE__ */ createStrokeIcon("arrows-ccw", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.76 1.76V5.76H5.76"/> <path d="M14.24 14.24V10.24H10.24"/> <path d="M2.71 4.69C3.35 3.67 4.27 2.85 5.37 2.34C6.46 1.83 7.68 1.65 8.87 1.82C10.07 1.99 11.19 2.5 12.1 3.29C13.01 4.08 13.67 5.12 14 6.28"/> <path d="M13.29 11.31C12.65 12.33 11.73 13.15 10.63 13.66C9.54 14.17 8.32 14.35 7.13 14.18C5.93 14.01 4.81 13.5 3.9 12.71C2.99 11.92 2.33 10.88 2 9.72"/> </g>');
var ArrowsContractSimple = /* @__PURE__ */ createStrokeIcon("arrows-contract-simple", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M14 6.51H9.49V2"/> <path d="M14.51 1.49L10 6"/> <path d="M2 9.49H6.51V14"/> <path d="M1.49 14.51L6 10"/> </g>');
var ArrowsContract = /* @__PURE__ */ createStrokeIcon("arrows-contract", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.47 1.47L6 6"/> <path d="M2 6H6V2"/> <path d="M14.53 1.47L10 6"/> <path d="M10 2V6H14"/> <path d="M14.53 14.53L10 10"/> <path d="M14 10H10V14"/> <path d="M1.47 14.53L6 10"/> <path d="M6 14V10H2"/> </g>');
var ArrowsCw = /* @__PURE__ */ createStrokeIcon("arrows-cw", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M14.24 1.76V5.76H10.24"/> <path d="M1.76 14.24V10.24H5.76"/> <path d="M13.29 4.69C12.65 3.67 11.73 2.85 10.63 2.34C9.54 1.83 8.32 1.65 7.13 1.82C5.93 1.99 4.81 2.5 3.9 3.29C2.99 4.08 2.33 5.12 2 6.28"/> <path d="M2.71 11.31C3.35 12.33 4.27 13.15 5.37 13.66C6.46 14.17 7.68 14.35 8.87 14.18C10.07 14.01 11.19 13.5 12.1 12.71C13.01 11.92 13.67 10.88 14 9.72"/> </g>');
var ArrowsDownUp = /* @__PURE__ */ createStrokeIcon("arrows-down-up", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.99 7.01V13.81"/> <path d="M1.47 11.49L4.99 15.01L8.51 11.49"/> <path d="M11.01 8.99V2.16"/> <path d="M14.53 4.51L11.01 0.99L7.49 4.51"/> </g>');
var ArrowsExpandSimple = /* @__PURE__ */ createStrokeIcon("arrows-expand-simple", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M6 14.51H1.49V10"/> <path d="M10 1.49H14.51V6"/> <path d="M6.55 9.45L1.49 14.51"/> <path d="M9.45 6.55L14.51 1.49"/> </g>');
var ArrowsExpand = /* @__PURE__ */ createStrokeIcon("arrows-expand", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M5.52 14.51H1.49V10.48"/> <path d="M1.49 5.52V1.49H5.52"/> <path d="M10.48 1.49H14.51V5.52"/> <path d="M14.51 10.48V14.51H10.48"/> <path d="M6 10L1.49 14.51"/> <path d="M6 6L1.49 1.49"/> <path d="M10 6L14.51 1.49"/> <path d="M10 10L14.51 14.51"/> </g>');
var ArrowsLeftRight = /* @__PURE__ */ createStrokeIcon("arrows-left-right", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.51 7.49L0.99 11.04L4.51 14.53"/> <path d="M2.03 11.01H8.99"/> <path d="M11.49 8.51L15.01 4.96L11.49 1.47"/> <path d="M13.88 4.99H7.01"/> </g>');
var ArrowsOutCardinal = /* @__PURE__ */ createStrokeIcon("arrows-out-cardinal", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 10.21V14.16"/> <path d="M5.73 13.01L8 15.28L10.27 13.01"/> <path d="M5.79 8H1.91"/> <path d="M2.99 5.73L0.72 8L2.99 10.27"/> <path d="M8 5.79V1.84"/> <path d="M10.27 2.99L8 0.72L5.73 2.99"/> <path d="M10.21 8H14"/> <path d="M13.01 10.27L15.28 8L13.01 5.73"/> </g>');
var Asterisk = /* @__PURE__ */ createStrokeIcon("asterisk", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M7.97 0.96V7.75"/> <path d="M1.29 5.8L7.53 7.91"/> <path d="M14.71 5.8L8.41 8"/> <path d="M3.82 13.69L7.63 8.56"/> <path d="M12.13 13.69L8.16 8.34"/> </g>');
var At = /* @__PURE__ */ createStrokeIcon("at", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M15.01 8A7.01 7.01 0 1 0 8 15.01L13.01 15.01"/> <path d="M15.05 8L15.05 8.38A2.11 2.11 0 0 1 10.82 8.38L10.82 5.45"/> <circle cx="8" cy="8" r="2.69"/> </g>');
var Atom = /* @__PURE__ */ createStrokeIcon("atom", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.08 2.08A8.37 4.01 45 1 1 13.92 13.92A8.37 4.01 45 1 1 2.08 2.08Z"/> <path d="M2.08 13.92A8.37 4.01 -45 1 1 13.92 2.08A8.37 4.01 -45 1 1 2.08 13.92Z"/> <circle cx="8" cy="8" r="1.03" fill="currentColor" stroke="none"/> </g>');
var Bandaid = /* @__PURE__ */ createStrokeIcon("bandaid", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M14.01 7A3.54 3.54 0 0 0 9 1.99L1.99 9A3.54 3.54 0 0 0 7 14.01Z"/> <path d="M7.44 3.44L12.56 8.56"/> <path d="M3.44 7.44L8.56 12.56"/> </g>');
var Banknote = /* @__PURE__ */ createStrokeIcon("banknote", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.43 4.51L14.59 4.51A0.45 0.45 0 0 1 15.04 4.95L15.04 11.58A0.45 0.45 0 0 1 14.59 12.03L1.43 12.03A0.45 0.45 0 0 1 0.99 11.58L0.99 4.95A0.45 0.45 0 0 1 1.43 4.51Z"/> <path d="M5.37 8.27A2.63 3.76 0 0 1 10.63 8.27A2.63 3.76 0 1 1 5.37 8.27Z"/> </g>');
var BanknotesStack = /* @__PURE__ */ createStrokeIcon("banknotes-stack", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.7 2L14.33 2A0.45 0.45 0 0 1 14.77 2.45L14.77 14.06A0.45 0.45 0 0 1 14.33 14.51L1.7 14.51A0.45 0.45 0 0 1 1.25 14.06L1.25 2.45A0.45 0.45 0 0 1 1.7 2Z"/> <path d="M1.25 11.54L14.77 11.54"/> <path d="M1.25 8.51L14.77 8.51"/> <path d="M5.76 5.29A2.24 3.28 0 0 1 10.24 5.29A2.24 3.28 0 1 1 5.76 5.29Z"/> </g>');
var Barbell = /* @__PURE__ */ createStrokeIcon("barbell", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <rect x="1" y="3.97" width="3.03" height="8.06" rx="0.4"/> <rect x="12" y="3.97" width="3.03" height="8.06" rx="0.4"/> <path d="M4.64 8H11.36"/> </g>');
var Basketball = /* @__PURE__ */ createStrokeIcon("basketball", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <circle cx="8" cy="8" r="7.01"/> <path d="M0.99 8H15.01"/> <path d="M3.27 2.83A6.08 6.08 0 0 1 3.27 13.17"/> <path d="M12.73 2.83A6.08 6.08 0 0 0 12.73 13.17"/> </g>');
var BeachUmbrella = /* @__PURE__ */ createStrokeIcon("beach-umbrella", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.55 3.52A7.02 7.02 0 1 1 12.48 13.45Z"/> <path d="M7.52 8.49L1.46 14.53"/> <path d="M12.5 3.5C10.54 2.67 8.1 4.32 5.69 6.66"/> <path d="M12.5 3.5C13.33 5.46 11.68 7.9 9.34 10.31"/> </g>');
var BeakerStop = /* @__PURE__ */ createStrokeIcon("beaker-stop", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.48 1.49L11.52 1.49"/> <path d="M6.51 1.49L6.51 5.89L1.6 13.46A0.69 0.69 0 0 0 2.19 14.53L6.55 14.53"/> <path d="M9.49 1.49L9.49 5.89L10.01 6.79"/> <path d="M3.85 10L6.77 10"/> <path d="M10.27 10.27L14.21 14.21"/> <circle cx="12.24" cy="12.24" r="2.79"/> </g>');
var Beaker = /* @__PURE__ */ createStrokeIcon("beaker", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.48 1.49L11.52 1.49"/> <path d="M6.51 1.49L6.51 5.97L1.55 13.41A0.72 0.72 0 0 0 2.15 14.53L13.85 14.53A0.72 0.72 0 0 0 14.45 13.41L9.49 5.97L9.49 1.49"/> <path d="M3.82 10L12.18 10"/> </g>');
var Beehouse = /* @__PURE__ */ createStrokeIcon("beehouse", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.44 1.49L14.56 1.49"/> <path d="M2.99 1.49L2.99 12L13.01 12L13.01 1.49"/> <path d="M4.99 12L4.99 14.55"/> <path d="M11.01 12L11.01 14.55"/> <path d="M6.45 4.51L9.55 4.51"/> </g>');
var BellDot = /* @__PURE__ */ createStrokeIcon("bell-dot", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 0.97A4.24 4.24 0 0 0 3.76 5.21L3.76 7.76L2.03 10.98A0.69 0.69 0 0 0 2.64 12L13.36 12A0.69 0.69 0 0 0 13.97 10.98L12.24 7.76"/> <path d="M6.01 12.99A1.99 1.99 0 0 0 9.99 12.99"/> <circle cx="12.01" cy="3.01" r="2.03" fill="currentColor" stroke="none"/> </g>');
var BellSlash = /* @__PURE__ */ createStrokeIcon("bell-slash", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M3.76 5.21L3.76 7.84L2.03 10.97A0.69 0.69 0 0 0 2.64 12L13.36 12A0.69 0.69 0 0 0 13.97 10.97L12.24 7.84L12.24 5.21A4.24 4.24 0 0 0 3.76 5.21Z"/> <path d="M6 12.99A2 2 0 0 0 10 12.99"/> <path d="M0.99 0.99L15.01 15.01"/> </g>');
var Bell = /* @__PURE__ */ createStrokeIcon("bell", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M3.76 5.21L3.76 7.84L2.03 10.97A0.69 0.69 0 0 0 2.64 12L13.36 12A0.69 0.69 0 0 0 13.97 10.97L12.24 7.84L12.24 5.21A4.24 4.24 0 0 0 3.76 5.21Z"/> <path d="M6 12.99A2 2 0 0 0 10 12.99"/> </g>');
var Binary = /* @__PURE__ */ createStrokeIcon("binary", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <rect x="2.51" y="0.99" width="3.49" height="5.12" rx="1.73"/> <rect x="10" y="10" width="3.49" height="5.09" rx="1.73"/> <path d="M9.97 1.24L11.71 1.36L11.76 6.03"/> <path d="M9.97 6L13.6 6.01"/> <path d="M2.46 10.18L4.19 10.37L4.24 15.04"/> <path d="M2.45 15.02H6.03"/> </g>');
var Binoculars = /* @__PURE__ */ createStrokeIcon("binoculars", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.13 10.43L3.36 2.72Q5.04 1.07 6.55 3.15L6.55 11.25"/> <path d="M14.87 10.43L12.64 2.72Q10.96 1.07 9.45 3.15L9.45 11.25"/> <path d="M6.55 6.51L9.45 6.51"/> <circle cx="3.77" cy="11.25" r="2.76"/> <circle cx="12.23" cy="11.25" r="2.76"/> </g>');
var Bluetooth = /* @__PURE__ */ createStrokeIcon("bluetooth", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2 4.99L14.05 11.03L8 15.01L8 0.99L14.05 4.97L2 11.01"/> </g>');
var BoardKanban = /* @__PURE__ */ createStrokeIcon("board-kanban", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <rect x="1.49" y="1.49" width="13.01" height="13.01" rx="1.52"/> <path d="M4.99 4.48V11.52"/> <path d="M11.01 4.48V9.55"/> <path d="M7.97 4.48V7.04"/> </g>');
var BookOpen = /* @__PURE__ */ createStrokeIcon("book-open", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8.07 5.48A3.48 3.48 0 0 1 15.03 5.48L15.03 14.02"/> <path d="M7.93 5.48A3.48 3.48 0 0 0 0.97 5.48L0.97 14.02"/> <path d="M8.32 12.96Q11.55 9.93 14.88 13.07"/> <path d="M7.68 12.96Q4.45 9.93 1.12 13.07"/> <path d="M8 4.45L8 14.02"/> </g>');
var Book = /* @__PURE__ */ createStrokeIcon("book", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.51 13.01V2.99A2 2 0 0 1 4.51 0.99H13.49V11.01H4.51A2 2 0 0 0 2.51 13.01Z"/> <path d="M2.51 13.01A2 2 0 0 0 4.51 15.01H13.49"/> </g>');
var Bookmark = /* @__PURE__ */ createStrokeIcon("bookmark", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M3.75 1.49H12.25A1 1 0 0 1 13.25 2.49V14.08A0.61 0.61 0 0 1 12.22 14.52L8.26 10.74A0.37 0.37 0 0 0 7.74 10.74L3.78 14.52A0.61 0.61 0 0 1 2.75 14.08V2.49A1 1 0 0 1 3.75 1.49Z"/> </g>');
var Books = /* @__PURE__ */ createStrokeIcon("books", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M7.49 1.71V14.29"/> <path d="M11.01 1.71V14.29"/> <path d="M14.48 1.71V14.29"/> <path d="M5.03 3.69L1.46 14.34"/> </g>');
var Bowtie = /* @__PURE__ */ createStrokeIcon("bowtie", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <rect x="6.0" y="5.76" width="4.0" height="4.48" rx="0.4"/> <path d="M6.00 6.01 2.58 3.59A1.01 1.01 0 0 0 0.99 4.42V11.58A1.01 1.01 0 0 0 2.58 12.41L6.00 9.99Z"/> <path d="M10.00 6.01 13.42 3.59A1.01 1.01 0 0 1 15.01 4.42V11.58A1.01 1.01 0 0 1 13.42 12.41L10.00 9.99Z"/> </g>');
var BracketDot = /* @__PURE__ */ createStrokeIcon("bracket-dot", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M6.03 1.49H5.01A1.52 1.52 0 0 0 3.49 2.99V5.39A2.53 2.53 0 0 1 0.96 8A2.53 2.53 0 0 1 3.49 10.61V13.01A1.52 1.52 0 0 0 5.01 14.51H6.03"/> <path d="M10.03 1.49H10.99A1.52 1.52 0 0 1 12.51 2.99V5.39A2.53 2.53 0 0 0 15.01 8"/> <circle cx="12.99" cy="12.99" r="2.0" fill="currentColor" stroke="none"/> </g>');
var BracketError = /* @__PURE__ */ createStrokeIcon("bracket-error", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M5.99 1.47L5.97 1.53L4.56 1.58L4.14 1.77L3.8 2.09L3.51 2.75L3.49 5.49L3.3 6.32L2.91 6.88L2.58 7.16L0.98 8L2.46 8.76L2.91 9.12L3.2 9.49L3.37 9.85L3.48 10.4L3.49 13.04L3.66 13.71L3.96 14.08L4.56 14.42L6 14.5L4.89 14.53L4.47 14.44L4.11 14.24L3.78 13.9L3.58 13.53L3.49 13V10.41L3.38 9.82L3.13 9.28L2.76 8.8L2.3 8.41L1.76 8.15L1.01 8.03L0.99 7.97L1.76 7.85L2.3 7.59L2.76 7.2L3.23 6.54L3.49 5.59L3.51 2.77L3.78 2.1L4.11 1.76L4.56 1.53L5.99 1.47Z"/> <path d="M10.98 1.47L11.44 1.53L11.81 1.7L12.14 2.01L12.42 2.47L12.51 3V5.59L12.62 6.18L12.87 6.72L13.24 7.2L13.7 7.59L14.24 7.85L15.03 7.98L14.98 7.95L15.01 8.02L14.36 7.93L13.8 7.7L13.31 7.33L12.91 6.83L12.64 6.28L12.53 5.79L12.51 2.96L12.43 2.51L12.2 2.09L11.66 1.66L11.22 1.53L10 1.5L10.98 1.47Z"/> <path d="M14.52 11.04L14.57 10.98L14.46 11.01L12.73 12.75L14.49 14.51L12.75 12.73L11.01 14.46L10.98 14.57L12.81 12.75L10.98 10.92L11.04 11.01L10.92 10.98L10.97 11.04L12.75 12.81L14.52 11.04Z"/> </g>');
var Bracket = /* @__PURE__ */ createStrokeIcon("bracket", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M5.97 1.49H5A1.5 1.5 0 0 0 3.5 2.99V5.38A2.62 2.62 0 0 1 0.88 8A2.62 2.62 0 0 1 3.5 10.62V13.01A1.5 1.5 0 0 0 5 14.51H5.97"/> <path d="M10.03 1.49H11A1.5 1.5 0 0 1 12.5 2.99V5.38A2.62 2.62 0 0 0 15.12 8A2.62 2.62 0 0 0 12.5 10.62V13.01A1.5 1.5 0 0 1 11 14.51H10.03"/> </g>');
var BracketsCurly = /* @__PURE__ */ createStrokeIcon("brackets-curly", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M6 14.53C6 14.53 4.98 14.48 4.7 14.48C4.43 14.48 3.52 13.8 3.48 13.07C3.43 12.34 3.68 10.23 3.25 9.53C2.57 8.43 1.93 8.5 1 8C0.99 8 0.99 7.99 1 7.98C1.93 7.49 2.57 7.62 3.25 6.52C3.68 5.82 3.43 3.71 3.48 2.98C3.52 2.24 4.43 1.56 4.7 1.56C4.98 1.56 6 1.52 6 1.52"/> <path d="M10 14.53C10 14.53 11.02 14.48 11.3 14.48C11.57 14.48 12.48 13.8 12.52 13.07C12.57 12.34 12.32 10.23 12.75 9.53C13.43 8.43 14.07 8.5 15 8C15.01 8 15.01 7.99 15 7.98C14.07 7.49 13.43 7.62 12.75 6.52C12.32 5.82 12.57 3.71 12.52 2.98C12.48 2.24 11.57 1.56 11.3 1.56C11.02 1.56 10 1.52 10 1.52"/> </g>');
var BracketsSquare = /* @__PURE__ */ createStrokeIcon("brackets-square", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M5.01 1.49H1.49V14.51H5.01"/> <path d="M10.99 1.49H14.51V14.51H10.99"/> </g>');
var BrainHourglass = /* @__PURE__ */ createStrokeIcon("brain-hourglass", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M7.61 2.05A1.92 1.92 0 1 0 4.5 4.29L4.45 4.32L4.33 4.5A1.92 1.92 0 1 0 2.76 7.92L2.75 7.97L2.76 8.02A1.92 1.92 0 1 0 4.33 11.45L4.45 11.63L4.5 11.66A1.92 1.92 0 0 0 5.5 14.71"/> <path d="M8.39 2.05A1.92 1.92 0 1 1 11.5 4.29L11.55 4.32L11.67 4.5A1.92 1.92 0 0 1 14.52 5.19"/> <path d="M8 2.48L8 5.52"/> <path d="M8.99 8.56L15.07 8.56"/> <path d="M8.99 14.91L15.07 14.91"/> <path d="M9.07 9.55L14.99 14"/> <path d="M14.99 9.55L9.07 14"/> </g>');
var BrainSimple = /* @__PURE__ */ createStrokeIcon("brain-simple", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M7.33 2.19A2.03 2.03 0 0 0 3.65 3.67L3.31 3.73L3.29 4.03A2 2 0 0 0 2.21 7.78L2.08 8.03L2.21 8.27A2 2 0 0 0 3.29 12.02L3.31 12.32L3.65 12.38A2.03 2.03 0 0 0 7.33 13.86"/> <path d="M8.67 2.19A2.03 2.03 0 0 1 12.35 3.67L12.69 3.73L12.71 4.03A2 2 0 0 1 13.79 7.78L13.92 8.03L13.79 8.27A2 2 0 0 1 12.71 12.02L12.69 12.32L12.35 12.38A2.03 2.03 0 0 1 8.67 13.86"/> <path d="M8 2.59L8 13.47"/> <path d="M8 9.39Q7.09 8.16 5.92 7.97"/> <path d="M8 9.39Q8.91 8.16 10.08 7.97"/> </g>');
var BrainSimplest = /* @__PURE__ */ createStrokeIcon("brain-simplest", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M7.37 2.21A2.03 2.03 0 0 0 3.65 3.66L3.31 3.73L3.29 4.03A2 2 0 0 0 2.21 7.78L2.08 8.03L2.21 8.27A2 2 0 0 0 3.29 12.02L3.31 12.32L3.65 12.39A2.03 2.03 0 0 0 7.37 13.85"/> <path d="M8.63 2.21A2.03 2.03 0 0 1 12.35 3.66L12.69 3.73L12.71 4.03A2 2 0 0 1 13.79 7.78L13.92 8.03L13.79 8.27A2 2 0 0 1 12.71 12.02L12.69 12.32L12.35 12.39A2.03 2.03 0 0 1 8.63 13.85"/> <path d="M8 2.59L8 13.47"/> </g>');
var BrainSlash = /* @__PURE__ */ createStrokeIcon("brain-slash", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M7.6 2.16A1.92 1.92 0 1 0 4.46 4.37L4.45 4.37L4.33 4.53A1.93 1.93 0 1 0 2.65 7.93L2.64 7.99L2.65 8.04A1.93 1.93 0 1 0 4.33 11.44L4.45 11.6L4.46 11.61A1.92 1.92 0 1 0 7.6 13.81"/> <path d="M8.4 2.16A1.92 1.92 0 1 1 11.54 4.37L11.55 4.37L11.67 4.53A1.93 1.93 0 1 1 13.35 7.93L13.36 7.99L13.35 8.04A1.93 1.93 0 1 1 11.67 11.44L11.55 11.6L11.54 11.61A1.92 1.92 0 1 1 8.4 13.81"/> <path d="M8 2.48L8 13.49"/> <path d="M0.97 0.97L15.03 15.03"/> </g>');
var Brain = /* @__PURE__ */ createStrokeIcon("brain", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M7.57 2.11A1.93 1.93 0 1 0 4.48 4.41L4.45 4.43L4.4 4.5A1.96 1.96 0 1 0 2.61 7.91L2.59 7.97L2.61 8.03A1.96 1.96 0 1 0 4.4 11.45L4.45 11.52L4.48 11.54A1.93 1.93 0 1 0 7.57 13.84"/> <path d="M8.43 2.11A1.93 1.93 0 1 1 11.52 4.41L11.55 4.43L11.6 4.5A1.96 1.96 0 1 1 13.39 7.91L13.41 7.97L13.39 8.03A1.96 1.96 0 1 1 11.6 11.45L11.55 11.52L11.52 11.54A1.93 1.93 0 1 1 8.43 13.84"/> <path d="M8 10.08Q7.25 8.32 5.45 7.95"/> <path d="M8 10.08Q8.75 8.32 10.55 7.95"/> <path d="M8 2.48L8 13.47"/> </g>');
var Briefcase = /* @__PURE__ */ createStrokeIcon("briefcase", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <rect x="1.25" y="4.75" width="13.49" height="9.49" rx="0.67"/> <path d="M5.49 4.75L5.49 2.32Q5.49 1.76 6.05 1.76L9.95 1.76Q10.51 1.76 10.51 2.32L10.51 4.75"/> <path d="M1.25 8.64H14.74"/> <path d="M8 8.64V10.99"/> </g>');
var Browser = /* @__PURE__ */ createStrokeIcon("browser", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <rect x="0.99" y="2.51" width="14.03" height="10.99" rx="0.99"/> <path d="M1.6 6H14.4"/> </g>');
var Browsers = /* @__PURE__ */ createStrokeIcon("browsers", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <rect x="0.99" y="5.49" width="11.01" height="8" rx="0.51"/> <path d="M1.6 8.51H11.36"/> <path d="M15.02 10.56L14.81 2.55L3.98 2.51"/> </g>');
var Brush = /* @__PURE__ */ createStrokeIcon("brush", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M12 1.49A1.77 1.77 0 1 1 14.51 4L10.99 7.53L11.96 8.37A1.46 1.46 0 0 1 11.96 10.43L7.46 14.98L0.99 8.51L5.5 4.01A1.39 1.39 0 0 1 7.43 3.98L8.5 4.99Z"/> <path d="M4.76 6.26L9.65 11.14"/> </g>');
var Bug = /* @__PURE__ */ createStrokeIcon("bug", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M13 8.51L12.96 7.38L12.81 6.58L12.52 5.83L12.03 4.97L14.77 2.21L12.07 4.97L11.21 4.17L10.33 3.58L9.53 3.25L8.14 2.88L10 1.02L9.94 1.01L8 3.02L6 0.99L7.87 2.89L6.45 3.25L5.64 3.58L4.78 4.16L3.94 4.98L1.23 2.21L3.97 4.97L3.48 5.83L3.19 6.58L3.04 7.38L3 8.51M13 8.51L15.02 8.48M13 8.51L12.96 9.61L12.81 10.41L12.52 11.18L12.03 12.05L14.74 14.74L12.06 12.04L11.08 12.95L10.1 13.54L9.08 13.89L8 14L6.92 13.89L5.9 13.54L4.92 12.95L3.94 12.04L1.26 14.74L3.97 12.05L3.48 11.18L3.19 10.41L3.04 9.61L3 8.51M3 8.51L0.98 8.48"/> <path d="M7.97 2.96L6.84 3.15L6 3.42L5.23 3.83L4.38 4.55L3.82 5.26L3.4 6.04L3.13 6.88L3.01 7.99L3.03 9.47L3.18 10.35L3.49 11.18L4.08 12.12L4.87 12.92L5.8 13.51L6.62 13.81L7.97 14.05V2.96Z"/> <path d="M8.03 14.05L9.16 13.86L10 13.6L10.77 13.18L11.62 12.46L12.18 11.76L12.6 10.98L12.87 10.14L12.99 9.02L12.97 7.54L12.82 6.66L12.51 5.83L11.92 4.89L11.13 4.09L10.2 3.51L9.38 3.2L8.03 2.96V14.05Z"/> </g>');
var Bugbot = /* @__PURE__ */ createStrokeIcon("bugbot", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.73 4.24A4.99 4.99 0 0 1 11.76 11.27"/> <path d="M3.02 8.17A4.99 4.99 0 0 0 8.09 12.99"/> <path d="M11.53 4.47L14.56 1.44"/> <path d="M4.47 11.53L1.44 14.56"/> <path d="M0.7 8L3.09 8"/> <path d="M15.3 8L12.91 8"/> <path d="M0.97 0.97L15.01 15.01"/> </g>');
var Building = /* @__PURE__ */ createStrokeIcon("building", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M3.01 15.01L3.01 1.28Q3.01 0.99 3.30 0.99L12.70 0.99Q12.99 0.99 12.99 1.28L12.99 15.01"/> <path d="M1.47 15.01H14.53"/> <path d="M8 12.51V15.01"/> <path d="M6.40 3.97V5.52M9.60 3.97V5.52M6.40 7.97V9.52M9.60 7.97V9.52"/> </g>');
var Buildings = /* @__PURE__ */ createStrokeIcon("buildings", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.49 1.49H10.51V14.51H1.49Z"/> <path d="M10.51 5H14.51V14.51H10.51"/> <path d="M6 14.51V12"/> <path d="M4.64 4.75V7.73M7.36 4.75V7.73"/> </g>');
var Bullseye = /* @__PURE__ */ createStrokeIcon("bullseye", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M9.05 1.06A7.02 7.02 0 1 0 14.92 6.85"/> <path d="M11.05 6.27A3.51 3.51 0 1 1 9.73 4.95"/> <path d="M12.51 0.99L12.51 3.49L15.04 3.49"/> <path d="M8 8L12.51 3.49"/> </g>');
var Calculator = /* @__PURE__ */ createStrokeIcon("calculator", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <rect x="2.51" y="0.99" width="10.99" height="14.03" rx="0.67"/> <path d="M2.51 6.99H13.49"/> <path d="M6.16 6.99V15.01M9.84 6.99V15.01"/> <path d="M2.51 10.99H9.84"/> </g>');
var CalendarHourglass = /* @__PURE__ */ createStrokeIcon("calendar-hourglass", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M5.01 14.51L2.13 14.51A0.59 0.59 0 0 1 1.55 13.92L1.55 3.61A0.59 0.59 0 0 1 2.13 3.03L13.92 3.03A0.59 0.59 0 0 1 14.51 3.61L14.51 4.55"/> <path d="M4.99 0.96L4.99 4.51"/> <path d="M11.01 0.96L11.01 4.51"/> <path d="M8.99 8.56L15.04 8.56"/> <path d="M8.99 14.97L15.04 14.97"/> <path d="M9.01 9.52L14.99 13.97"/> <path d="M14.99 9.52L9.01 13.97"/> </g>');
var Calendar = /* @__PURE__ */ createStrokeIcon("calendar", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <rect x="1.49" y="2.99" width="13.01" height="11.52" rx="0.67"/> <path d="M4.99 0.99V4.99M11.01 0.99V4.99"/> </g>');
var Camera = /* @__PURE__ */ createStrokeIcon("camera", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M3.84 4.01L1.72 4.37L1.01 5.13L0.99 12.5L1.43 13.55L2.48 14H13.52L14.57 13.55L15.01 12.5L14.93 4.95L14.28 4.37L12.19 4.07L10.96 2H5.04L3.84 4.01Z"/> <circle cx="8" cy="8.25" r="2.51"/> </g>');
var Car = /* @__PURE__ */ createStrokeIcon("car", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <rect x="1.49" y="6.11" width="13.02" height="5.89" rx="0.56"/> <path d="M2.01 4.99L2.98 3.09Q3.53 2 4.75 2.00L11.25 2.00Q12.47 2 13.02 3.09L13.99 4.99"/> <path d="M0.75 4.99H2.01M13.99 4.99H15.25"/> <path d="M5.01 8.99H10.99"/> <path d="M1.49 12.00V13.97M14.51 12.00V13.97"/> </g>');
var Cardholder = /* @__PURE__ */ createStrokeIcon("cardholder", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <rect x="0.99" y="2.0" width="14.03" height="12.0" rx="1.07"/> <path d="M0.99 5.33H15.01"/> <path d="M0.99 8.51H5.79A2.21 2.21 0 0 0 10.21 8.51H15.01"/> </g>');
var Castle = /* @__PURE__ */ createStrokeIcon("castle", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.52 1.45L4.52 4"/> <path d="M8 1.45L8 4"/> <path d="M11.48 1.45L11.48 4"/> <path d="M4.52 4L11.48 4"/> <path d="M6 4L6 8.51"/> <path d="M10 4L10 8.51"/> <path d="M1.49 8.51L14.51 8.51"/> <path d="M1.49 5.97L1.49 14.51"/> <path d="M14.51 5.97L14.51 14.51"/> <path d="M1.49 14.51L14.51 14.51"/> <path d="M8 11.95L8 14.51"/> </g>');
var Cd = /* @__PURE__ */ createStrokeIcon("cd", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <circle cx="8" cy="8" r="7.01"/> <circle cx="8" cy="8" r="2"/> </g>');
var ChartBars = /* @__PURE__ */ createStrokeIcon("chart-bars", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M7.97 1.44V14.56"/> <path d="M12.99 5.97V14.56"/> <path d="M3.01 9.44V14.56"/> </g>');
var ChartLine = /* @__PURE__ */ createStrokeIcon("chart-line", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.49 1.49V14.51H14.51"/> <path d="M1.49 10.41L5.99 6.2L9.02 9.69L14.51 4.51"/> </g>');
var ChartPie = /* @__PURE__ */ createStrokeIcon("chart-pie", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 0.98L8 8L15.02 8"/> <circle cx="8" cy="8" r="7.02"/> </g>');
var ChartPyramid = /* @__PURE__ */ createStrokeIcon("chart-pyramid", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8.34 1.67L14.63 13.31A0.47 0.47 0 0 1 14.22 14H1.78A0.47 0.47 0 0 1 1.37 13.31L7.66 1.67A0.39 0.39 0 0 1 8.34 1.67Z"/> <path d="M4.77 7.01H11.23M2.88 10.51H13.12"/> </g>');
var ChartScatter = /* @__PURE__ */ createStrokeIcon("chart-scatter", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.49 1.49V14.51H14.51"/> <circle cx="13.01" cy="2.99" r="1.01" fill="currentColor" stroke="none"/> <circle cx="6.99" cy="4.51" r="1.01" fill="currentColor" stroke="none"/> <circle cx="12" cy="7.49" r="1.01" fill="currentColor" stroke="none"/> <circle cx="8" cy="8.51" r="1.01" fill="currentColor" stroke="none"/> <circle cx="5.01" cy="10.99" r="1.01" fill="currentColor" stroke="none"/> </g>');
var ChatBubbleChevronsLeftRight = /* @__PURE__ */ createStrokeIcon("chat-bubble-chevrons-left-right", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.49 7.75A6.76 6.76 0 1 1 8.25 14.51L1.49 14.51Z"/> <path d="M6.51 6.51L5.02 8L6.51 9.49"/> <path d="M9.49 6.51L10.98 8L9.49 9.49"/> </g>');
var ChatBubbleEllipsis = /* @__PURE__ */ createStrokeIcon("chat-bubble-ellipsis", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.49 7.75A6.76 6.76 0 1 1 8.25 14.51L1.49 14.51Z"/> <circle cx="5.25" cy="7.76" r="1" fill="currentColor" stroke="none"/> <circle cx="8.24" cy="7.76" r="1" fill="currentColor" stroke="none"/> <circle cx="11.25" cy="7.76" r="1" fill="currentColor" stroke="none"/> </g>');
var ChatBubbleExclamation = /* @__PURE__ */ createStrokeIcon("chat-bubble-exclamation", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.49 7.75A6.76 6.76 0 1 1 8.25 14.51L1.49 14.51Z"/> <path d="M8 4.48L8 7.04"/> <circle cx="8" cy="10.51" r="1.04" fill="currentColor" stroke="none"/> </g>');
var ChatBubblePencil = /* @__PURE__ */ createStrokeIcon("chat-bubble-pencil", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8.27 0.99A6.77 6.77 0 0 0 1.49 7.76L1.49 14.53L8.27 14.53A6.77 6.77 0 0 0 14.82 9.47"/> <path d="M12.25 1.14L14.86 3.75L8.1 10.51L5.49 10.51L5.49 7.9Z"/> <path d="M9.95 3.44L12.56 6.05"/> </g>');
var ChatBubbleQuestion = /* @__PURE__ */ createStrokeIcon("chat-bubble-question", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.49 7.75A6.76 6.76 0 1 1 8.25 14.51L1.49 14.51Z"/> <path d="M6.49 5.01Q7.03 3.91 8.25 4.03A1.78 1.78 0 1 1 8.39 7.47L8.23 8.51"/> <circle cx="8.24" cy="10.99" r="1.01" fill="currentColor" stroke="none"/> </g>');
var ChatBubble = /* @__PURE__ */ createStrokeIcon("chat-bubble", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.49 7.75A6.76 6.76 0 1 1 8.25 14.51L1.49 14.51Z"/> </g>');
var ChatBubblesGrid = /* @__PURE__ */ createStrokeIcon("chat-bubbles-grid", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M0.97 3.73C0.97 3.18 1.13 2.65 1.44 2.2C1.74 1.74 2.17 1.39 2.67 1.18C3.18 0.97 3.73 0.92 4.27 1.02C4.8 1.13 5.3 1.39 5.68 1.78C6.07 2.16 6.33 2.66 6.44 3.19C6.54 3.73 6.49 4.28 6.28 4.79C6.07 5.29 5.72 5.72 5.26 6.03C4.81 6.33 4.28 6.49 3.73 6.49H0.97V3.73Z"/> <path d="M9.51 3.73C9.51 3.18 9.67 2.65 9.98 2.2C10.28 1.74 10.71 1.39 11.21 1.18C11.72 0.97 12.27 0.92 12.81 1.02C13.34 1.13 13.84 1.39 14.22 1.78C14.61 2.16 14.87 2.66 14.98 3.19C15.08 3.73 15.03 4.28 14.82 4.79C14.61 5.29 14.26 5.72 13.8 6.03C13.35 6.33 12.82 6.49 12.27 6.49H9.51V3.73Z"/> <path d="M0.97 12.27C0.97 11.72 1.13 11.19 1.44 10.74C1.74 10.28 2.17 9.93 2.67 9.72C3.18 9.51 3.73 9.46 4.27 9.56C4.8 9.67 5.3 9.93 5.68 10.32C6.07 10.7 6.33 11.2 6.44 11.73C6.54 12.27 6.49 12.82 6.28 13.33C6.07 13.83 5.72 14.26 5.26 14.57C4.81 14.87 4.28 15.03 3.73 15.03H0.97V12.27Z"/> <path d="M9.51 12.27C9.51 11.72 9.67 11.19 9.98 10.74C10.28 10.28 10.71 9.93 11.21 9.72C11.72 9.51 12.27 9.46 12.81 9.56C13.34 9.67 13.84 9.93 14.22 10.32C14.61 10.7 14.87 11.2 14.98 11.73C15.08 12.27 15.03 12.82 14.82 13.33C14.61 13.83 14.26 14.26 13.8 14.57C13.35 14.87 12.82 15.03 12.27 15.03H9.51V12.27Z"/> </g>');
var ChatBubbles = /* @__PURE__ */ createStrokeIcon("chat-bubbles", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M14.51 6A4.51 4.51 0 1 0 10 10.51L14.51 10.51Z"/> <path d="M10.53 10.48A4.53 4.53 0 0 1 6.03 14.51L1.49 14.51L1.49 9.97A4.53 4.53 0 0 1 5.52 5.47"/> </g>');
var CheckCircle = /* @__PURE__ */ createStrokeIcon("check-circle", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <circle cx="8" cy="8" r="7.01"/> <path d="M5.01 8.27L7.25 10.27L11.49 6.24"/> </g>');
var CheckSmall = /* @__PURE__ */ createStrokeIcon("check-small", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M11.01 6.19L7.12 10L4.99 7.99"/> </g>');
var CheckSquare = /* @__PURE__ */ createStrokeIcon("check-square", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <rect x="1.49" y="1.49" width="13.01" height="13.01" rx="1.52"/> <path d="M4.97 7.95L7.28 10.05L11.5 5.94"/> </g>');
var Check = /* @__PURE__ */ createStrokeIcon("check", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M13.79 4.45L6.27 11.81L2.16 7.92"/> </g>');
var Checks = /* @__PURE__ */ createStrokeIcon("checks", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M13.58 1.41L6 8.77L2.42 5.41"/> <path d="M13.52 6.96L6.05 14.27L2.42 10.96"/> </g>');
var ChefHat = /* @__PURE__ */ createStrokeIcon("chef-hat", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4 15.03L4 9.48A3.01 3.01 0 1 1 5.09 3.58A2.91 2.91 0 0 1 10.91 3.58A3.01 3.01 0 1 1 12 9.48L12 15.03"/> <path d="M4 12L12 12"/> <path d="M4 15.03L12 15.03"/> </g>');
var ChessKing = /* @__PURE__ */ createStrokeIcon("chess-king", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 7.67Q10.4 5.36 11.76 5.48A2.77 2.77 0 1 1 11.54 11.02L11.45 14.51"/> <path d="M8 7.67Q5.6 5.36 4.24 5.48A2.77 2.77 0 1 0 4.46 11.02L4.55 14.51"/> <path d="M7.84 8.43Q9.32 5.91 11.18 5.54"/> <path d="M8.16 8.43Q6.68 5.91 4.82 5.54"/> <path d="M8 0.96L8 14.13"/> <path d="M5.97 3.01L10.03 3.01"/> <path d="M4.48 14.51L11.52 14.51"/> </g>');
var ChessTower = /* @__PURE__ */ createStrokeIcon("chess-tower", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M3.51 1.45L3.51 4.97"/> <path d="M8 1.45L8 4.97"/> <path d="M12.49 1.45L12.49 4.97"/> <path d="M3.51 4.97L12.49 4.97"/> <path d="M6.55 4.97L4.76 11.57"/> <path d="M9.45 4.97L11.24 11.57"/> <path d="M3.07 11.57L12.93 11.57L12.93 15.03L3.07 15.03Z"/> </g>');
var ChevronCircleDown = /* @__PURE__ */ createStrokeIcon("chevron-circle-down", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <circle cx="8" cy="8" r="7.01"/> <path d="M5.47 7.01L8 9.41L10.53 7.01"/> </g>');
var ChevronCircleLeft = /* @__PURE__ */ createStrokeIcon("chevron-circle-left", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <circle cx="8" cy="8" r="7.01"/> <path d="M8.99 5.47L6.59 8L8.99 10.53"/> </g>');
var ChevronCircleRight = /* @__PURE__ */ createStrokeIcon("chevron-circle-right", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <circle cx="8" cy="8" r="7.01"/> <path d="M7.01 10.53L9.41 8L7.01 5.47"/> </g>');
var ChevronCircleUp = /* @__PURE__ */ createStrokeIcon("chevron-circle-up", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <circle cx="8" cy="8" r="7.01"/> <path d="M10.53 8.99L8 6.59L5.47 8.99"/> </g>');
var ChevronDownMedium = /* @__PURE__ */ createStrokeIcon("chevron-down-medium", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.56 6.87L8 10.29L11.44 6.87"/> </g>');
var ChevronDownSmall = /* @__PURE__ */ createStrokeIcon("chevron-down-small", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.99 7.01L8 10L11.01 7.01"/> </g>');
var ChevronDown = /* @__PURE__ */ createStrokeIcon("chevron-down", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.51 5.47L8 11.01L13.49 5.47"/> </g>');
var ChevronLeftMedium = /* @__PURE__ */ createStrokeIcon("chevron-left-medium", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M9.13 4.56L5.71 8L9.13 11.44"/> </g>');
var ChevronLeftSmall = /* @__PURE__ */ createStrokeIcon("chevron-left-small", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8.99 4.99L6 8L8.99 11.01"/> </g>');
var ChevronLeft = /* @__PURE__ */ createStrokeIcon("chevron-left", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M10.53 2.51L4.99 8L10.53 13.49"/> </g>');
var ChevronRightMedium = /* @__PURE__ */ createStrokeIcon("chevron-right-medium", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M6.87 11.44L10.29 8L6.87 4.56"/> </g>');
var ChevronRightSmall = /* @__PURE__ */ createStrokeIcon("chevron-right-small", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M7.01 11.01L10 8L7.01 4.99"/> </g>');
var ChevronRight = /* @__PURE__ */ createStrokeIcon("chevron-right", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M5.47 13.49L11.01 8L5.47 2.51"/> </g>');
var ChevronUpDownMedium = /* @__PURE__ */ createStrokeIcon("chevron-up-down-medium", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.56 5.47L8 2.01L11.44 5.47"/> <path d="M4.56 10.57L8 13.99L11.44 10.57"/> </g>');
var ChevronUpDownSmall = /* @__PURE__ */ createStrokeIcon("chevron-up-down-small", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.99 5.79L8 2.76L11.01 5.79"/> <path d="M4.99 10.25L8 13.24L11.01 10.25"/> </g>');
var ChevronUpMedium = /* @__PURE__ */ createStrokeIcon("chevron-up-medium", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.56 9.73L8 6.26L11.44 9.73"/> </g>');
var ChevronUpSmall = /* @__PURE__ */ createStrokeIcon("chevron-up-small", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.99 9.51L8 6.48L11.01 9.51"/> </g>');
var ChevronUp = /* @__PURE__ */ createStrokeIcon("chevron-up", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M13.49 10.53L8 4.99L2.51 10.53"/> </g>');
var ChevronsDownUp = /* @__PURE__ */ createStrokeIcon("chevrons-down-up", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M3.97 2L8 6.03L12.03 2"/> <path d="M3.97 14L8 10L12.03 14"/> </g>');
var ChevronsDown = /* @__PURE__ */ createStrokeIcon("chevrons-down", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.47 1.47L8 8.03L14.53 1.47"/> <path d="M1.47 7.97L8 14.53L14.53 7.97"/> </g>');
var ChevronsLeftRight = /* @__PURE__ */ createStrokeIcon("chevrons-left-right", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.99 3.97L0.99 8L4.99 12.03"/> <path d="M11.01 3.97L15.01 8L11.01 12.03"/> </g>');
var ChevronsLeft = /* @__PURE__ */ createStrokeIcon("chevrons-left", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M14.53 1.47L7.97 8L14.53 14.53"/> <path d="M8.03 1.47L1.47 8L8.03 14.53"/> </g>');
var ChevronsRightDottedLeft = /* @__PURE__ */ createStrokeIcon("chevrons-right-dotted-left", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 1.49L14.52 8L8 14.51"/> <path d="M1.47 1.47L2.17 2.17"/> <path d="M4.09 4.09L5.43 5.43"/> <path d="M7.34 7.34L8.02 8L7.34 8.66"/> <path d="M4.09 11.91L5.43 10.57"/> <path d="M1.47 14.53L2.17 13.83"/> </g>');
var ChevronsRight = /* @__PURE__ */ createStrokeIcon("chevrons-right", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.47 14.53L8.03 8L1.47 1.47"/> <path d="M7.97 14.53L14.53 8L7.97 1.47"/> </g>');
var ChevronsUpDown = /* @__PURE__ */ createStrokeIcon("chevrons-up-down", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M3.97 4.99L8 0.99L12.03 4.99"/> <path d="M3.97 11.01L8 15.01L12.03 11.01"/> </g>');
var ChevronsUp = /* @__PURE__ */ createStrokeIcon("chevrons-up", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M14.53 14.53L8 7.97L1.47 14.53"/> <path d="M14.53 8.03L8 1.47L1.47 8.03"/> </g>');
var ChipSimple = /* @__PURE__ */ createStrokeIcon("chip-simple", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M3.49 3L12.51 3A0.49 0.49 0 0 1 13 3.49L13 12.51A0.49 0.49 0 0 1 12.51 13L3.49 13A0.49 0.49 0 0 1 3 12.51L3 3.49A0.49 0.49 0 0 1 3.49 3Z"/> <path d="M6 0.99L6 3"/> <path d="M10 0.99L10 3"/> <path d="M6 15.01L6 13"/> <path d="M10 15.01L10 13"/> <path d="M0.99 6L3 6"/> <path d="M0.99 10L3 10"/> <path d="M15.01 6L13 6"/> <path d="M15.01 10L13 10"/> </g>');
var Chip = /* @__PURE__ */ createStrokeIcon("chip", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <rect x="3.01" y="8.03" width="4.96" height="4.96"/> <rect x="7.97" y="8.03" width="4.96" height="4.96"/> <rect x="3.01" y="3.01" width="4.96" height="4.96"/> <rect x="7.97" y="3.01" width="4.96" height="4.96"/> <path d="M13.16 6L15.02 6"/> <path d="M0.98 6L2.84 6"/> <path d="M13.16 10.03L15.02 10.03"/> <path d="M0.98 10.03L2.84 10.03"/> <path d="M5.98 2.86L5.98 1"/> <path d="M5.98 15.04L5.98 13.17"/> <path d="M10.02 2.86L10.02 1"/> <path d="M10.02 15.04L10.02 13.17"/> </g>');
var CircleCircle = /* @__PURE__ */ createStrokeIcon("circle-circle", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <circle cx="8" cy="8" r="7.01"/> <circle cx="8" cy="8" r="3.01"/> </g>');
var CircleDashed = /* @__PURE__ */ createStrokeIcon("circle-dashed", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M6.66 1.12A7.01 7.01 0 0 1 9.34 1.12"/> <path d="M11.92 2.19A7.01 7.01 0 0 1 13.81 4.08"/> <path d="M14.88 6.66A7.01 7.01 0 0 1 14.88 9.34"/> <path d="M13.81 11.92A7.01 7.01 0 0 1 11.92 13.81"/> <path d="M9.34 14.88A7.01 7.01 0 0 1 6.66 14.88"/> <path d="M4.08 13.81A7.01 7.01 0 0 1 2.19 11.92"/> <path d="M1.12 9.34A7.01 7.01 0 0 1 1.12 6.66"/> <path d="M2.19 4.08A7.01 7.01 0 0 1 4.08 2.19"/> </g>');
var Circle = /* @__PURE__ */ createStrokeIcon("circle", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <circle cx="8" cy="8" r="7.01"/> </g>');
var CirclesCheck = /* @__PURE__ */ createStrokeIcon("circles-check", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <circle cx="6.24" cy="9.76" r="5.26"/> <path d="M7.13 1.71A5.25 5.25 0 0 1 14.28 8.87"/> <path d="M8.25 8.73L6.03 10.95A0.41 0.41 0 0 1 5.45 10.95L4.25 9.74"/> </g>');
var Circles = /* @__PURE__ */ createStrokeIcon("circles", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <circle cx="6.24" cy="9.76" r="5.26"/> <path d="M7.13 1.7C8.14 1.13 9.31 0.9 10.46 1.06C11.61 1.23 12.67 1.76 13.49 2.59C14.3 3.42 14.82 4.49 14.96 5.64C15.1 6.79 14.86 7.96 14.27 8.96"/> </g>');
var Clipboard = /* @__PURE__ */ createStrokeIcon("clipboard", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.01 0.97A1.51 1.51 0 0 0 2.51 2.48L2.51 13.52A1.51 1.51 0 0 0 4.01 15.03L11.99 15.03A1.51 1.51 0 0 0 13.49 13.52L13.49 2.48A1.51 1.51 0 0 0 11.99 0.97"/> <path d="M6.48 4L6.48 2.48A1.52 1.52 0 0 1 9.52 2.48L9.52 4"/> <path d="M4.96 4L11.04 4"/> <path d="M5.44 7.89L10.56 7.89"/> <path d="M5.44 11.01L10.56 11.01"/> </g>');
var Clock = /* @__PURE__ */ createStrokeIcon("clock", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <circle cx="8" cy="8" r="7.01"/> <path d="M8 4.51V8H4.51"/> </g>');
var Clone = /* @__PURE__ */ createStrokeIcon("clone", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.49 5.49V13.5C1.49 14.17 1.83 14.51 2.5 14.51H10.51"/> <rect x="4.51" y="1.49" width="10" height="10" rx="1.01"/> </g>');
var Close = /* @__PURE__ */ createStrokeIcon("close", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M3.01 3.01L12.99 12.99M12.99 3.01L3.01 12.99"/> </g>');
var CloudArrowDown = /* @__PURE__ */ createStrokeIcon("cloud-arrow-down", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M0.98 10.03L0.98 8.48A3 3 0 0 1 3.98 5.48L4.01 4.99A3.99 3.99 0 0 1 11.99 4.99L12.02 5.48A3 3 0 0 1 15.02 8.48L15.02 10.03"/> <path d="M4.51 11.49L8 14.99L11.49 11.49"/> <path d="M8 7.47L8 14.99"/> </g>');
var CloudArrowUp = /* @__PURE__ */ createStrokeIcon("cloud-arrow-up", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M0.98 10.03L0.98 8.48A3 3 0 0 1 3.98 5.48L4.01 4.99A3.99 3.99 0 0 1 11.99 4.99L12.02 5.48A3 3 0 0 1 15.02 8.48L15.02 10.03"/> <path d="M4.51 11.01L8 7.52L11.49 11.01"/> <path d="M8 7.52L8 15.03"/> </g>');
var Cloud = /* @__PURE__ */ createStrokeIcon("cloud", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4 6.51A4 4 0 0 1 12 6.51L12 7.56A2.75 2.75 0 1 1 12.52 13L3.48 13A2.75 2.75 0 1 1 4 7.56Z"/> </g>');
var CodeSimple = /* @__PURE__ */ createStrokeIcon("code-simple", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M5.49 3.49L0.99 8L5.49 12.51"/> <path d="M10.51 3.49L15.01 8L10.51 12.51"/> </g>');
var Code = /* @__PURE__ */ createStrokeIcon("code", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M3.78 4.97L0.74 8L3.78 11.03"/> <path d="M12.22 4.97L15.26 8L12.22 11.03"/> <path d="M10.03 1.97L6 14.05"/> </g>');
var Cog = /* @__PURE__ */ createStrokeIcon("cog", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M6.2 2.91L6.68 1.19A6.93 6.93 0 0 1 9.32 1.19L9.8 2.91A5.4 5.4 0 0 1 11.51 3.89L13.23 3.45A6.93 6.93 0 0 1 14.56 5.74L13.31 7.02A5.4 5.4 0 0 1 13.31 8.98L14.56 10.26A6.93 6.93 0 0 1 13.23 12.55L11.51 12.11A5.4 5.4 0 0 1 9.8 13.09L9.32 14.81A6.93 6.93 0 0 1 6.68 14.81L6.2 13.09A5.4 5.4 0 0 1 4.49 12.11L2.77 12.55A6.93 6.93 0 0 1 1.44 10.26L2.69 8.98A5.4 5.4 0 0 1 2.69 7.02L1.44 5.74A6.93 6.93 0 0 1 2.77 3.45L4.49 3.89Z"/> <circle cx="8" cy="8" r="2.27"/> </g>');
var CollectionPlus = /* @__PURE__ */ createStrokeIcon("collection-plus", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.48 2.52H13.52"/> <path d="M14.8 7.5L15.12 6.51A0.75 0.75 0 0 0 14.41 5.53L1.69 5.53A0.9 0.9 0 0 0 0.84 6.71L2.89 12.96A0.75 0.75 0 0 0 3.61 13.48L7.5 13.48"/> <path d="M12.5 9.49V14.51M10.03 12H14.99"/> </g>');
var Collection = /* @__PURE__ */ createStrokeIcon("collection", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 5.53L14.35 5.53A0.8 0.8 0 0 1 15.12 6.56L13.19 13A0.69 0.69 0 0 1 12.53 13.49L3.47 13.49A0.69 0.69 0 0 1 2.81 13L0.88 6.56A0.8 0.8 0 0 1 1.65 5.53Z"/> <path d="M2.45 2.51L13.55 2.51"/> </g>');
var ColorMode = /* @__PURE__ */ createStrokeIcon("color-mode", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 0.98L8 15.02"/> <path d="M8 4.77L14.24 4.77"/> <path d="M8 8L15.02 8"/> <path d="M8 11.23L14.24 11.23"/> <circle cx="8" cy="8" r="7.02"/> </g>');
var Command = /* @__PURE__ */ createStrokeIcon("command", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M5.84 5.84L10.16 5.84L10.16 10.16L5.84 10.16Z"/> <path d="M3.65 1.47L3.85 1.47A1.99 1.99 0 0 1 5.84 3.45L5.84 5.84L3.45 5.84A1.99 1.99 0 0 1 1.47 3.85L1.47 3.45A1.99 1.99 0 0 1 3.45 1.47Z"/> <path d="M12.35 1.47L12.55 1.47A1.99 1.99 0 0 1 14.53 3.45L14.53 3.85A1.99 1.99 0 0 1 12.55 5.84L10.16 5.84L10.16 3.45A1.99 1.99 0 0 1 12.15 1.47Z"/> <path d="M3.65 10.16L5.84 10.16L5.84 12.55A1.99 1.99 0 0 1 3.85 14.53L3.45 14.53A1.99 1.99 0 0 1 1.47 12.55L1.47 12.15A1.99 1.99 0 0 1 3.45 10.16Z"/> <path d="M12.35 10.16L12.55 10.16A1.99 1.99 0 0 1 14.53 12.15L14.53 12.55A1.99 1.99 0 0 1 12.55 14.53L12.15 14.53A1.99 1.99 0 0 1 10.16 12.55L10.16 10.16Z"/> </g>');
var CommentDashed = /* @__PURE__ */ createStrokeIcon("comment-dashed", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M6.45 1.49L9.55 1.49"/> <path d="M3.52 1.49L2.51 1.49A1.01 1.01 0 0 0 1.49 2.51L1.49 5.01"/> <path d="M12.48 1.49L13.49 1.49A1.01 1.01 0 0 1 14.51 2.51L14.51 5.01"/> <path d="M1.49 8.48L1.49 10.99A1.01 1.01 0 0 0 2.51 12"/> <path d="M14.51 8.48L14.51 10.99A1.01 1.01 0 0 1 13.49 12"/> <path d="M4.96 12L6.28 12L6.65 12.68"/> <path d="M11.04 12L9.72 12L9.35 12.68"/> <path d="M7.6 14.33L8 15.03L8.4 14.33"/> </g>');
var CommentDot = /* @__PURE__ */ createStrokeIcon("comment-dot", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8.52 1.49L2.43 1.49A0.93 0.93 0 0 0 1.49 2.43L1.49 11.07A0.93 0.93 0 0 0 2.43 12L6.17 12L8 15.03L9.83 12L13.57 12A0.93 0.93 0 0 0 14.51 11.07L14.51 7.48"/> <circle cx="12.99" cy="3.01" r="2.01" fill="currentColor" stroke="none"/> </g>');
var Comment = /* @__PURE__ */ createStrokeIcon("comment", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.39 1.49L13.61 1.49A0.89 0.89 0 0 1 14.51 2.39L14.51 11.11A0.89 0.89 0 0 1 13.61 12L9.79 12L8 15.01L6.21 12L2.39 12A0.89 0.89 0 0 1 1.49 11.11L1.49 2.39A0.89 0.89 0 0 1 2.39 1.49Z"/> </g>');
var Comments = /* @__PURE__ */ createStrokeIcon("comments", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.21 4.52L10.85 4.52A0.67 0.67 0 0 1 11.52 5.19L11.52 11.89A0.67 0.67 0 0 1 10.85 12.56L8.01 12.56L6.53 15.05L5.05 12.56L2.21 12.56A0.67 0.67 0 0 1 1.55 11.89L1.55 5.19A0.67 0.67 0 0 1 2.21 4.52Z"/> <path d="M5.44 1.49L13.83 1.49A0.68 0.68 0 0 1 14.51 2.17L14.51 9.01"/> </g>');
var CompassCheck = /* @__PURE__ */ createStrokeIcon("compass-check", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8.52 14.99A7.01 7.01 0 1 1 14.99 8.52"/> <path d="M10.77 5.23L9.28 9.28L5.23 10.77L6.72 6.72Z"/> <path d="M10.96 12.99L12.47 14.49L15.31 11.76"/> </g>');
var CompassDot = /* @__PURE__ */ createStrokeIcon("compass-dot", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8.52 14.99A7.01 7.01 0 1 1 14.99 8.52"/> <path d="M10.77 5.23L9.28 9.28L5.23 10.77L6.72 6.72Z"/> <circle cx="12.99" cy="12.99" r="2.01" fill="currentColor" stroke="none"/> </g>');
var Compass = /* @__PURE__ */ createStrokeIcon("compass", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M10.77 5.23L9.28 9.28L5.23 10.77L6.72 6.72Z"/> <circle cx="8" cy="8" r="7.01"/> </g>');
var Cookie = /* @__PURE__ */ createStrokeIcon("cookie", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M14.99 7.46A7.01 7.01 0 1 1 8.56 1.01A2.45 2.45 0 0 0 11.06 4.93A2.46 2.46 0 0 0 14.99 7.46Z"/> <circle cx="6" cy="10.99" r="1" fill="currentColor" stroke="none"/> <circle cx="10" cy="10" r="1" fill="currentColor" stroke="none"/> <circle cx="6" cy="6" r="1" fill="currentColor" stroke="none"/> </g>');
var Copy = /* @__PURE__ */ createStrokeIcon("copy", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M5.51 1.47L13.55 1.47A1 1 0 0 1 14.55 2.47L14.55 10.51A1 1 0 0 1 13.55 11.51L5.51 11.51A1 1 0 0 1 4.51 10.51L4.51 2.47A1 1 0 0 1 5.51 1.47Z"/> <path d="M1.55 5.47L1.55 13.95A0.56 0.56 0 0 0 2.11 14.51L10.56 14.51"/> </g>');
var CornersIn = /* @__PURE__ */ createStrokeIcon("corners-in", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M5 1.45L5 4.53A0.47 0.47 0 0 1 4.53 5L1.45 5"/> <path d="M14.55 5L11.47 5A0.47 0.47 0 0 1 11 4.53L11 1.45"/> <path d="M11 14.55L11 11.47A0.47 0.47 0 0 1 11.47 11L14.55 11"/> <path d="M1.45 11L4.53 11A0.47 0.47 0 0 1 5 11.47L5 14.55"/> </g>');
var CornersOutCheck = /* @__PURE__ */ createStrokeIcon("corners-out-check", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M5.01 1.49L2.43 1.49A0.93 0.93 0 0 0 1.49 2.43L1.49 5.01"/> <path d="M14.51 5.01L14.51 2.43A0.93 0.93 0 0 0 13.57 1.49L10.99 1.49"/> <path d="M10.99 14.51L13.57 14.51A0.93 0.93 0 0 0 14.51 13.57L14.51 10.99"/> <path d="M1.49 10.99L1.49 13.57A0.93 0.93 0 0 0 2.43 14.51L5.01 14.51"/> <path d="M4.96 8L7.01 9.88L11.04 6"/> </g>');
var CornersOutSparkle = /* @__PURE__ */ createStrokeIcon("corners-out-sparkle", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.79 1.49L2.43 1.49A0.93 0.93 0 0 0 1.49 2.43L1.49 4.79"/> <path d="M14.51 4.79L14.51 2.43A0.93 0.93 0 0 0 13.57 1.49L11.21 1.49"/> <path d="M11.21 14.51L13.57 14.51A0.93 0.93 0 0 0 14.51 13.57L14.51 11.21"/> <path d="M1.49 11.21L1.49 13.57A0.93 0.93 0 0 0 2.43 14.51L4.79 14.51"/> <path d="M8 4.24L9.19 6.5A0.75 0.75 0 0 0 9.5 6.81L11.76 8L9.5 9.19A0.75 0.75 0 0 0 9.19 9.5L8 11.76L6.81 9.5A0.75 0.75 0 0 0 6.5 9.19L4.24 8L6.5 6.81A0.75 0.75 0 0 0 6.81 6.5L8 4.24Z"/> </g>');
var CornersOut = /* @__PURE__ */ createStrokeIcon("corners-out", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M5.01 1.49L2.43 1.49A0.93 0.93 0 0 0 1.49 2.43L1.49 5.01"/> <path d="M14.51 5.01L14.51 2.43A0.93 0.93 0 0 0 13.57 1.49L10.99 1.49"/> <path d="M10.99 14.51L13.57 14.51A0.93 0.93 0 0 0 14.51 13.57L14.51 10.99"/> <path d="M1.49 10.99L1.49 13.57A0.93 0.93 0 0 0 2.43 14.51L5.01 14.51"/> </g>');
var CostHigh = /* @__PURE__ */ createStrokeIcon("cost-high", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M3.95 6.35Q4 4.69 2.19 4.69L2.83 4.69Q1.07 4.69 1.07 6.51L1.07 6.8Q2.37 8 4 9.09L4 9.36Q4 11.31 2.19 11.31L2.83 11.31Q1.07 11.31 1.07 9.65"/> <path d="M2.51 3.52L2.51 5.12"/> <path d="M2.51 12.48L2.51 10.88"/> <path d="M9.44 6.35Q9.49 4.69 7.68 4.69L8.32 4.69Q6.56 4.69 6.56 6.51L6.56 6.8Q7.87 8 9.49 9.09L9.49 9.36Q9.49 11.31 7.68 11.31L8.32 11.31Q6.56 11.31 6.56 9.65"/> <path d="M8 3.52L8 5.12"/> <path d="M8 12.48L8 10.88"/> <path d="M14.93 6.35Q14.99 4.69 13.17 4.69L13.81 4.69Q12.05 4.69 12.05 6.51L12.05 6.8Q13.36 8 14.99 9.09L14.99 9.36Q14.99 11.31 13.17 11.31L13.81 11.31Q12.05 11.31 12.05 9.65"/> <path d="M13.49 3.52L13.49 5.12"/> <path d="M13.49 12.48L13.49 10.88"/> </g>');
var CostLow = /* @__PURE__ */ createStrokeIcon("cost-low", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M9.44 6.35Q9.49 4.69 7.68 4.69L8.32 4.69Q6.56 4.69 6.56 6.51L6.56 6.8Q7.87 8 9.49 9.09L9.49 9.36Q9.49 11.31 7.68 11.31L8.32 11.31Q6.56 11.31 6.56 9.65"/> <path d="M8 3.52L8 5.12"/> <path d="M8 12.48L8 10.88"/> </g>');
var CostMedium = /* @__PURE__ */ createStrokeIcon("cost-medium", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M6.69 6.35Q6.64 4.69 4.93 4.69L5.57 4.69Q3.81 4.69 3.81 6.64L3.81 6.67Q4.99 8 6.64 9.09L6.64 9.63Q6.64 11.25 4.93 11.25L5.57 11.25Q3.81 11.25 3.81 9.65"/> <path d="M5.25 3.52L5.25 5.12"/> <path d="M5.25 12.48L5.25 10.83"/> <path d="M12.19 6.35Q12.13 4.69 10.43 4.69L11.07 4.69Q9.31 4.69 9.31 6.64L9.31 6.67Q10.48 8 12.13 9.09L12.13 9.63Q12.13 11.25 10.43 11.25L11.07 11.25Q9.31 11.25 9.31 9.65"/> <path d="M10.75 3.52L10.75 5.12"/> <path d="M10.75 12.48L10.75 10.83"/> </g>');
var CreditCard = /* @__PURE__ */ createStrokeIcon("credit-card", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.97 2.48L14.03 2.48A1 1 0 0 1 15.03 3.48L15.03 12.52A1 1 0 0 1 14.03 13.52L1.97 13.52A1 1 0 0 1 0.97 12.52L0.97 3.48A1 1 0 0 1 1.97 2.48Z"/> <path d="M0.97 6L15.03 6"/> <path d="M8.96 10.51L12.05 10.51"/> </g>');
var CrossMedical = /* @__PURE__ */ createStrokeIcon("cross-medical", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M5.54 1.27L10.46 1.27L10.46 5.54L14.73 5.54L14.73 10.46L10.46 10.46L10.46 14.73L5.54 14.73L5.54 10.46L1.27 10.46L1.27 5.54L5.54 5.54Z"/> </g>');
var Crosshair = /* @__PURE__ */ createStrokeIcon("crosshair", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 0.99L8 3.79"/> <path d="M15.01 8L12.21 8"/> <path d="M8 15.01L8 12.21"/> <path d="M0.99 8L3.79 8"/> <circle cx="8" cy="8" r="7.01"/> <circle cx="8" cy="8" r="1.25" fill="currentColor" stroke="none"/> </g>');
var Crown = /* @__PURE__ */ createStrokeIcon("crown", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M6.67 3.17L7.52 1.38A0.53 0.53 0 0 1 8.48 1.38L10.57 5.77A0.23 0.23 0 0 0 10.87 5.87L14.76 3.97A0.31 0.31 0 0 1 15.19 4.32L13.55 11.01L2.45 11.01L0.81 4.32A0.31 0.31 0 0 1 1.24 3.97L5.13 5.87A0.23 0.23 0 0 0 5.43 5.77Z"/> <path d="M2.45 11.01L13.55 11.01L13.55 13.99L2.45 13.99Z"/> </g>');
var CrystalBall = /* @__PURE__ */ createStrokeIcon("crystal-ball", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M3.69 11.82A6.38 6.38 0 0 1 8 0.73"/> <path d="M14.16 8.78A6.38 6.38 0 0 1 12.31 11.82"/> <path d="M3.67 11.82L12.29 11.82L13.28 15L2.72 15Z"/> <path d="M12 0.6L13.04 2.64A0.75 0.75 0 0 0 13.37 2.97L15.41 4.01L13.37 5.05A0.75 0.75 0 0 0 13.04 5.38L12 7.42L10.96 5.38A0.75 0.75 0 0 0 10.63 5.05L8.59 4.01L10.63 2.97A0.75 0.75 0 0 0 10.96 2.64L12 0.6Z"/> </g>');
var CubeCoordinates = /* @__PURE__ */ createStrokeIcon("cube-coordinates", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 0.76L14.33 4.48L14.33 11.52L8 15.24L1.67 11.52L1.67 4.48Z"/> <path d="M8 4.48L8 7.96"/> <path d="M8 7.96L11.07 9.76"/> <path d="M8 7.96L4.93 9.76"/> </g>');
var CubeNodes = /* @__PURE__ */ createStrokeIcon("cube-nodes", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 4.76L8 9.23"/> <path d="M8 9.23L4.13 11.5"/> <path d="M8 9.23L11.87 11.5"/> <circle cx="8" cy="3" r="1.76"/> <circle cx="2.59" cy="12.4" r="1.79"/> <circle cx="13.41" cy="12.4" r="1.79"/> </g>');
var CubeTransparent = /* @__PURE__ */ createStrokeIcon("cube-transparent", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 0.76L14.33 4.48L14.33 11.52L8 15.24L1.67 11.52L1.67 4.48Z"/> <path d="M8 0.76L8 15.24"/> <path d="M1.67 4.48L8 8"/> <path d="M1.67 11.52L8 8"/> <path d="M14.33 4.48L7.76 8"/> <path d="M14.33 11.52L7.76 8"/> </g>');
var Cube = /* @__PURE__ */ createStrokeIcon("cube", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 0.76L14.33 4.48L14.33 11.52L8 15.24L1.67 11.52L1.67 4.48Z"/> <path d="M8 8L8 15.24"/> <path d="M14.33 4.48L8 8"/> <path d="M1.67 4.48L8 8"/> </g>');
var CurrencyBtc = /* @__PURE__ */ createStrokeIcon("currency-btc", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M9.26 7.99A2.67 2.62 0 0 0 9.26 2.75H3.93A0.43 0.43 0 0 0 3.5 3.18V12.82A0.43 0.43 0 0 0 3.93 13.25H9.7A2.73 2.63 0 0 0 9.7 7.99H3.5"/> <path d="M6 0.75V2.75"/> <path d="M8.99 0.75V2.75"/> <path d="M6 13.25V15.25"/> <path d="M8.99 13.25V15.25"/> </g>');
var CurrencyDollar = /* @__PURE__ */ createStrokeIcon("currency-dollar", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M11.63 4.86A3.68 2.74 0 1 0 6.83 7.71L9.17 8.29A3.68 2.74 0 1 1 4.37 11.14"/> <path d="M8 0.71V2.37M8 15.29V13.63"/> </g>');
var CurrencyEth = /* @__PURE__ */ createStrokeIcon("currency-eth", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 0.75L13.49 7.55L8 15.23L2.51 7.55Z"/> <path d="M3.69 7.97Q5.92 9.07 8 10.27Q10.08 9.07 12.31 7.97"/> </g>');
var CursorText = /* @__PURE__ */ createStrokeIcon("cursor-text", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.48 1.49L5.73 1.49Q6.88 1.6 8 2.97"/> <path d="M4.48 14.51L5.73 14.51Q6.88 14.4 8 13.03"/> <path d="M11.52 1.49L10.27 1.49Q9.12 1.6 8 2.97"/> <path d="M11.52 14.51L10.27 14.51Q9.12 14.4 8 13.03"/> <path d="M8 2.67L8 13.33"/> <path d="M5.44 8L10.56 8"/> </g>');
var Cutlery = /* @__PURE__ */ createStrokeIcon("cutlery", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.47 1.49L1.47 5.95Q1.52 7.07 3.2 8.11"/> <path d="M6.53 1.49L6.53 5.95Q6.48 7.07 4.8 8.11"/> <path d="M4 1.49L4 14.53"/> <path d="M14.55 3.73A2.55 2.55 0 0 0 9.45 3.73L9.45 6.12A2.55 2.55 0 0 0 14.55 6.12Z"/> <path d="M12 8.24L12 14.53"/> </g>');
var Cylinder = /* @__PURE__ */ createStrokeIcon("cylinder", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.25 4.71A6.75 3.48 0 0 1 14.75 4.71A6.75 3.48 0 0 1 1.25 4.71Z"/> <path d="M1.25 4.71L1.25 11.27"/> <path d="M14.75 4.71L14.75 11.27"/> <path d="M1.25 11.27A6.75 3.48 0 0 0 14.75 11.27"/> </g>');
var Dashboard = /* @__PURE__ */ createStrokeIcon("dashboard", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.43 2L13.57 2A0.93 0.93 0 0 1 14.51 2.93L14.51 13.07A0.93 0.93 0 0 1 13.57 14L2.43 14A0.93 0.93 0 0 1 1.49 13.07L1.49 2.93A0.93 0.93 0 0 1 2.43 2Z"/> <path d="M8 2L8 14"/> <path d="M8 8L14.51 8"/> </g>');
var DatabaseNetwork = /* @__PURE__ */ createStrokeIcon("database-network", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.25 4.71A6.75 3.48 0 0 1 14.75 4.71A6.75 3.48 0 0 1 1.25 4.71Z"/> <path d="M1.25 4.71L1.25 8.02"/> <path d="M14.75 4.71L14.75 8.02"/> <path d="M1.25 8.02A6.75 3.48 0 0 0 14.75 8.02"/> <path d="M8 11.73L8 14.51"/> <path d="M1.43 14.51L14.57 14.51"/> </g>');
var Database = /* @__PURE__ */ createStrokeIcon("database", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.25 4.71A6.75 3.48 0 0 1 14.75 4.71A6.75 3.48 0 0 1 1.25 4.71Z"/> <path d="M1.25 4.71L1.25 11.27"/> <path d="M14.75 4.71L14.75 11.27"/> <path d="M1.25 11.27A6.75 3.48 0 0 0 14.75 11.27"/> <path d="M1.25 7.96A6.75 3.48 0 0 0 14.75 7.96"/> </g>');
var DebugRestart = /* @__PURE__ */ createStrokeIcon("debug-restart", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.58 11.13A6.26 6.26 0 1 0 2.19 5.68"/> <path d="M1.76 1.72L1.76 5.76L5.81 5.76"/> </g>');
var DebugStart = /* @__PURE__ */ createStrokeIcon("debug-start", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M9.52 4.4L14.33 7.22A0.91 0.91 0 0 1 14.33 8.78L4.89 14.31A1.01 1.01 0 0 1 3.37 13.43L3.37 2.57A1.01 1.01 0 0 1 4.89 1.69Z"/> </g>');
var DebugStop = /* @__PURE__ */ createStrokeIcon("debug-stop", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M5.49 5.49L10.51 5.49L10.51 10.51L5.49 10.51Z"/> <circle cx="8" cy="8" r="7.02"/> </g>');
var DeckchairUmbrella = /* @__PURE__ */ createStrokeIcon("deckchair-umbrella", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M5.49 5.49A4.51 4.51 0 0 1 14.51 5.49Z"/> <path d="M10 5.49L10 9.01"/> <path d="M1.47 7.95L3.52 12.04"/> <path d="M3.48 12.04L14.55 12.04"/> <path d="M5.45 12.25L4.48 14.56"/> <path d="M12.52 12.25L13.52 14.56"/> </g>');
var DeviceCameraVideo = /* @__PURE__ */ createStrokeIcon("device-camera-video", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.44 3.01L9.58 3.01A1.45 1.45 0 0 1 11.03 4.47L11.03 11.53A1.45 1.45 0 0 1 9.58 12.99L2.44 12.99A1.45 1.45 0 0 1 0.99 11.53L0.99 4.47A1.45 1.45 0 0 1 2.44 3.01Z"/> <path d="M11.03 6.99L15.01 4.45L15.01 11.55L11.03 9.01Z"/> </g>');
var DeviceCamera = /* @__PURE__ */ createStrokeIcon("device-camera", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.99 2.08L10.93 2.08L12.37 4.19L14.03 4.19A0.91 0.91 0 0 1 14.93 5.09L14.93 12.99A0.91 0.91 0 0 1 14.03 13.89L1.97 13.89A0.91 0.91 0 0 1 1.07 12.99L1.07 5.09A0.91 0.91 0 0 1 1.97 4.19L3.63 4.19Z"/> <circle cx="8" cy="8.24" r="2.51"/> </g>');
var Diagram = /* @__PURE__ */ createStrokeIcon("diagram", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M5.95 0.99L10.05 0.99A0.24 0.24 0 0 1 10.29 1.23L10.29 4.77A0.24 0.24 0 0 1 10.05 5.01L5.95 5.01A0.24 0.24 0 0 1 5.71 4.77L5.71 1.23A0.24 0.24 0 0 1 5.95 0.99Z"/> <path d="M1.21 11.01L5.31 11.01A0.24 0.24 0 0 1 5.55 11.25L5.55 14.79A0.24 0.24 0 0 1 5.31 15.03L1.21 15.03A0.24 0.24 0 0 1 0.97 14.79L0.97 11.25A0.24 0.24 0 0 1 1.21 11.01Z"/> <path d="M10.69 11.01L14.79 11.01A0.24 0.24 0 0 1 15.03 11.25L15.03 14.79A0.24 0.24 0 0 1 14.79 15.03L10.69 15.03A0.24 0.24 0 0 1 10.45 14.79L10.45 11.25A0.24 0.24 0 0 1 10.69 11.01Z"/> <path d="M7.71 5.53L3.4 10.64"/> <path d="M8.29 5.53L12.6 10.64"/> </g>');
var DiffAdded = /* @__PURE__ */ createStrokeIcon("diff-added", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.87 1.49L13.13 1.49A1.37 1.37 0 0 1 14.51 2.87L14.51 13.13A1.37 1.37 0 0 1 13.13 14.51L2.87 14.51A1.37 1.37 0 0 1 1.49 13.13L1.49 2.87A1.37 1.37 0 0 1 2.87 1.49Z"/> <path d="M8 4.97L8 11.03"/> <path d="M4.97 8L11.03 8"/> </g>');
var DiffIgnored = /* @__PURE__ */ createStrokeIcon("diff-ignored", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.87 1.49L13.13 1.49A1.37 1.37 0 0 1 14.51 2.87L14.51 13.13A1.37 1.37 0 0 1 13.13 14.51L2.87 14.51A1.37 1.37 0 0 1 1.49 13.13L1.49 2.87A1.37 1.37 0 0 1 2.87 1.49Z"/> <path d="M5.47 5.47L10.53 10.53"/> </g>');
var DiffModified = /* @__PURE__ */ createStrokeIcon("diff-modified", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.87 1.49L13.13 1.49A1.37 1.37 0 0 1 14.51 2.87L14.51 13.13A1.37 1.37 0 0 1 13.13 14.51L2.87 14.51A1.37 1.37 0 0 1 1.49 13.13L1.49 2.87A1.37 1.37 0 0 1 2.87 1.49Z"/> <circle cx="8" cy="8" r="1.25" fill="currentColor" stroke="none"/> </g>');
var DiffMultiple = /* @__PURE__ */ createStrokeIcon("diff-multiple", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M5.5 3.99L10.09 3.99A0.91 0.91 0 0 1 10.99 4.9L10.99 14.09A0.91 0.91 0 0 1 10.09 14.99L2.93 14.99A0.91 0.91 0 0 1 2.02 14.09L2.02 7.47Z"/> <path d="M7.48 0.99L13.02 0.99A1 1 0 0 1 14.02 1.99L14.02 12.04"/> <path d="M6.51 6.99L6.51 10.02"/> <path d="M4.99 8.51L8.02 8.51"/> <path d="M4.95 12L8.06 12"/> </g>');
var DiffRemoved = /* @__PURE__ */ createStrokeIcon("diff-removed", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.87 1.49L13.13 1.49A1.37 1.37 0 0 1 14.51 2.87L14.51 13.13A1.37 1.37 0 0 1 13.13 14.51L2.87 14.51A1.37 1.37 0 0 1 1.49 13.13L1.49 2.87A1.37 1.37 0 0 1 2.87 1.49Z"/> <path d="M4.95 8L11.05 8"/> </g>');
var DiffRenamed = /* @__PURE__ */ createStrokeIcon("diff-renamed", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.87 1.49L13.13 1.49A1.37 1.37 0 0 1 14.51 2.87L14.51 13.13A1.37 1.37 0 0 1 13.13 14.51L2.87 14.51A1.37 1.37 0 0 1 1.49 13.13L1.49 2.87A1.37 1.37 0 0 1 2.87 1.49Z"/> <path d="M4.95 8L10.47 8"/> <path d="M8.23 5.25L11.01 8L8.23 10.75"/> </g>');
var DiffSingleArrowRightUp = /* @__PURE__ */ createStrokeIcon("diff-single-arrow-right-up", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M6.55 15.01L3.44 15.01A0.93 0.93 0 0 1 2.51 14.08L2.51 5.01L6.53 0.99L12.59 0.99A0.93 0.93 0 0 1 13.52 1.92L13.52 6.55"/> <path d="M8 4.97L8 9.01"/> <path d="M5.98 6.99L10.02 6.99"/> <path d="M5.99 11.49L8.04 11.49"/> <path d="M11.19 10.51L15.05 10.51L15.05 14.26"/> <path d="M15.05 10.51L10.51 15.03"/> </g>');
var DiffSingleDot = /* @__PURE__ */ createStrokeIcon("diff-single-dot", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M9.01 15.03L3.52 15.03A1.01 1.01 0 0 1 2.51 14.02L2.51 5.01L6.53 0.99L12.53 0.99A1.01 1.01 0 0 1 13.54 2L13.54 8.04"/> <path d="M8 4.97L8 9.01"/> <path d="M5.98 6.99L10.02 6.99"/> <path d="M5.99 11.49L9.01 11.49"/> <circle cx="12.99" cy="12.99" r="2.01" fill="currentColor" stroke="none"/> </g>');
var DiffSingle = /* @__PURE__ */ createStrokeIcon("diff-single", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M6.53 0.99L12.53 0.99A1.01 1.01 0 0 1 13.54 2L13.54 14A1.01 1.01 0 0 1 12.53 15.01L3.52 15.01A1.01 1.01 0 0 1 2.51 14L2.51 5.01Z"/> <path d="M8 4.97L8 9.01"/> <path d="M5.98 6.99L10.02 6.99"/> <path d="M5.99 11.49L10.03 11.49"/> </g>');
var Diff = /* @__PURE__ */ createStrokeIcon("diff", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.99 1.45L6.01 1.45A0.53 0.53 0 0 1 6.54 1.99L6.54 14A0.53 0.53 0 0 1 6.01 14.53L1.99 14.53A0.53 0.53 0 0 1 1.45 14L1.45 1.99A0.53 0.53 0 0 1 1.99 1.45Z"/> <path d="M9.99 1.45L14.01 1.45A0.53 0.53 0 0 1 14.55 1.99L14.55 14A0.53 0.53 0 0 1 14.01 14.53L9.99 14.53A0.53 0.53 0 0 1 9.46 14L9.46 1.99A0.53 0.53 0 0 1 9.99 1.45Z"/> <path d="M1.45 4.51L6.54 4.51"/> <path d="M9.46 9.49L14.55 9.49"/> </g>');
var Discard = /* @__PURE__ */ createStrokeIcon("discard", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.99 2.99L13.01 13.01"/> <path d="M13.01 2.99L2.99 13.01"/> </g>');
var DisplayCheck = /* @__PURE__ */ createStrokeIcon("display-check", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M6.55 2.02L2.25 2.02A0.75 0.75 0 0 0 1.49 2.77L1.49 9.75A0.75 0.75 0 0 0 2.25 10.51L13.75 10.51A0.75 0.75 0 0 0 14.51 9.75L14.51 6.47"/> <path d="M8 10.51L8 14"/> <path d="M4.48 14L11.52 14"/> <path d="M9.45 2.47L11.53 4.47L15.01 0.99"/> </g>');
var DisplayCircle = /* @__PURE__ */ createStrokeIcon("display-circle", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M7.52 2.02L2.25 2.02A0.75 0.75 0 0 0 1.49 2.77L1.49 9.75A0.75 0.75 0 0 0 2.25 10.51L13.75 10.51A0.75 0.75 0 0 0 14.51 9.75L14.51 8.71"/> <path d="M8 10.51L8 14"/> <path d="M4.48 14L11.52 14"/> <circle cx="12.75" cy="3.25" r="2.27"/> </g>');
var DisplayConnect = /* @__PURE__ */ createStrokeIcon("display-connect", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M6.03 2.02L2.25 2.02A0.75 0.75 0 0 0 1.49 2.77L1.49 9.75A0.75 0.75 0 0 0 2.25 10.51L13.75 10.51A0.75 0.75 0 0 0 14.51 9.75L14.51 8.48"/> <path d="M8 10.51L8 14"/> <path d="M4.48 14L11.52 14"/> <path d="M8.49 1.45L10.4 3.51L8.49 5.53"/> <path d="M14.53 1.45L12.62 3.51L14.53 5.53"/> </g>');
var DisplayPlay = /* @__PURE__ */ createStrokeIcon("display-play", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M7.52 2.02L2.23 2.02A0.73 0.73 0 0 0 1.49 2.75L1.49 9.77A0.73 0.73 0 0 0 2.23 10.51L13.77 10.51A0.73 0.73 0 0 0 14.51 9.77L14.51 7.96"/> <path d="M8 10.51L8 14"/> <path d="M4.48 14L11.52 14"/> <path d="M13.13 2.18L14.98 3.22A0.33 0.33 0 0 1 14.98 3.8L11.02 6.04A0.17 0.17 0 0 1 10.76 5.89L10.76 1.14A0.17 0.17 0 0 1 11.02 0.99Z"/> </g>');
var DisplayWaves = /* @__PURE__ */ createStrokeIcon("display-waves", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M6.03 2.51L2.31 2.51A0.73 0.73 0 0 0 1.57 3.24L1.57 10.26A0.73 0.73 0 0 0 2.31 10.99L14.03 10.99"/> <path d="M8 10.99L8 14.51"/> <path d="M4.48 14.51L11.52 14.51"/> <path d="M9.74 4.51A2.48 2.48 0 0 1 12.22 6.99"/> <path d="M9.74 1.47A5.52 5.52 0 0 1 15.26 6.99"/> </g>');
var Display = /* @__PURE__ */ createStrokeIcon("display", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.37 2.01L13.63 2.01A0.88 0.88 0 0 1 14.51 2.89L14.51 9.63A0.88 0.88 0 0 1 13.63 10.51L2.37 10.51A0.88 0.88 0 0 1 1.49 9.63L1.49 2.89A0.88 0.88 0 0 1 2.37 2.01Z"/> <path d="M8 10.51L8 14"/> <path d="M4.48 14L11.52 14"/> </g>');
var Displays = /* @__PURE__ */ createStrokeIcon("displays", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.25 4.75L10.71 4.75A0.76 0.76 0 0 1 11.47 5.51L11.47 10.49A0.76 0.76 0 0 1 10.71 11.25L2.25 11.25A0.76 0.76 0 0 1 1.49 10.49L1.49 5.51A0.76 0.76 0 0 1 2.25 4.75Z"/> <path d="M4.48 1.76L13.61 1.76A0.89 0.89 0 0 1 14.51 2.65L14.51 8.27"/> <path d="M6.48 11.25L6.48 14.24"/> <path d="M3.94 14.24L9.03 14.24"/> </g>');
var Dot = /* @__PURE__ */ createStrokeIcon("dot", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <circle cx="8" cy="8" r="4" fill="currentColor" stroke="none"/> </g>');
var Dots3Horizontal = /* @__PURE__ */ createStrokeIcon("dots-3-horizontal", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <circle cx="3.77" cy="8" r="1.25" fill="currentColor" stroke="none"/> <circle cx="8" cy="8" r="1.25" fill="currentColor" stroke="none"/> <circle cx="12.23" cy="8" r="1.25" fill="currentColor" stroke="none"/> </g>');
var Dots3Vertical = /* @__PURE__ */ createStrokeIcon("dots-3-vertical", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <circle cx="8" cy="3.77" r="1.25" fill="currentColor" stroke="none"/> <circle cx="8" cy="8" r="1.25" fill="currentColor" stroke="none"/> <circle cx="8" cy="12.23" r="1.25" fill="currentColor" stroke="none"/> </g>');
var Drop = /* @__PURE__ */ createStrokeIcon("drop", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M3.75 6.35L7.78 1.06A0.28 0.28 0 0 1 8.22 1.06L12.25 6.35A5.33 5.33 0 1 1 3.75 6.35Z"/> </g>');
var Easel = /* @__PURE__ */ createStrokeIcon("easel", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.22 1.49L13.78 1.49A0.68 0.68 0 0 1 14.46 2.17L14.46 9.91A0.68 0.68 0 0 1 13.78 10.59L2.22 10.59A0.68 0.68 0 0 1 1.54 9.91L1.54 2.17A0.68 0.68 0 0 1 2.22 1.49Z"/> <path d="M8 10.59L8 14.51"/> <path d="M6.31 10.59L3.53 14.61"/> <path d="M9.69 10.59L12.47 14.61"/> </g>');
var Edit = /* @__PURE__ */ createStrokeIcon("edit", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.79 10.72L10.79 1.72A0.98 0.98 0 0 1 12.17 1.72L14.29 3.83A0.98 0.98 0 0 1 14.29 5.21L5.29 14.21A1.01 1.01 0 0 1 4.57 14.51L1.49 14.51L1.49 11.44A1.02 1.02 0 0 1 1.79 10.72Z"/> <path d="M8.49 4.01L11.99 7.51"/> </g>');
var Elephant = /* @__PURE__ */ createStrokeIcon("elephant", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M3.01 13.52A2.02 2.02 0 0 1 0.99 11.5V6.45A3.93 3.93 0 0 1 4.92 2.52H11.08A3.93 3.93 0 0 1 15.01 6.45V14H11.76V11.01H8.75V14H5.47V10.25A1.38 1.38 0 0 0 3.82 8.9L2.48 9.17A1.86 1.86 0 0 0 0.99 10.99"/> <path d="M6.92 2.52A2.54 2.54 0 0 1 9.46 5.06L9.46 6.05A1.97 1.97 0 0 1 7.49 8.02"/> <circle cx="4.27" cy="5.76" r="0.75" fill="currentColor" stroke="none"/> </g>');
var EnvelopeOpen = /* @__PURE__ */ createStrokeIcon("envelope-open", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 1.09L14.51 6.15L14.51 14.41L1.49 14.41L1.49 6.15Z"/> <path d="M1.71 6.19L8 10.4L14.29 6.19"/> </g>');
var Eraser = /* @__PURE__ */ createStrokeIcon("eraser", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M10.68 1.69L14.82 5.83A0.96 0.96 0 0 1 14.82 7.19L7.49 14.52L4.53 14.52L1.19 11.18A0.96 0.96 0 0 1 1.19 9.82L9.32 1.69A0.96 0.96 0 0 1 10.68 1.69Z"/> <path d="M3.51 7.5L9.01 13"/> <path d="M7.49 14.52H14.54"/> </g>');
var Error = /* @__PURE__ */ createStrokeIcon("error", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M5.47 5.47L10.53 10.53"/> <path d="M10.53 5.47L5.47 10.53"/> <circle cx="8" cy="8" r="7.01"/> </g>');
var ExclamationCircle = /* @__PURE__ */ createStrokeIcon("exclamation-circle", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 4.49L8 7.52"/> <circle cx="8" cy="8" r="7.01"/> <circle cx="8" cy="10.99" r="1.04" fill="currentColor" stroke="none"/> </g>');
var ExclamationTriangle = /* @__PURE__ */ createStrokeIcon("exclamation-triangle", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M12.07 6.97L15.02 11.97A1.27 1.27 0 0 1 13.93 13.88L2.07 13.88A1.27 1.27 0 0 1 0.98 11.97L7.1 1.57A1.04 1.04 0 0 1 8.9 1.57Z"/> <path d="M8 5.49L8 8"/> <circle cx="8" cy="10.99" r="1.01" fill="currentColor" stroke="none"/> </g>');
var ExecutionParallel = /* @__PURE__ */ createStrokeIcon("execution-parallel", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 1.49L14.51 8L8 14.51"/> <path d="M1.45 4.24L10.15 4.24"/> <path d="M1.45 8L13.33 8"/> <path d="M1.45 11.76L10.15 11.76"/> </g>');
var ExecutionSequential = /* @__PURE__ */ createStrokeIcon("execution-sequential", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M3.47 4.97L6.51 8L3.47 11.03"/> <path d="M0.95 8L5.6 8"/> <path d="M12 4.97L15.04 8L12 11.03"/> <path d="M9.48 8L14.13 8"/> </g>');
var Extensions = /* @__PURE__ */ createStrokeIcon("extensions", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.49 4.51H5.51A1 1 0 0 1 6.51 5.51V9.49H10.5A1 1 0 0 1 11.5 10.49V13.51A1 1 0 0 1 10.5 14.51H2.49A1 1 0 0 1 1.49 13.51V5.51A1 1 0 0 1 2.49 4.51Z"/> <path d="M1.49 9.49H6.51V14.51"/> <path d="M11 0.99H14.01A1 1 0 0 1 15.01 1.99V5A1 1 0 0 1 14.01 6H11A1 1 0 0 1 10 5V1.99A1 1 0 0 1 11 0.99Z"/> </g>');
var EyeClosed = /* @__PURE__ */ createStrokeIcon("eye-closed", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M12.33 6.83A5.87 5.87 0 0 1 3.67 6.83"/> <path d="M0.97 3.97L3.53 6.79L0.97 9.6"/> <path d="M15.03 3.97L12.47 6.79L15.03 9.6"/> <path d="M8 8.96L8 12.52"/> </g>');
var EyeSlash = /* @__PURE__ */ createStrokeIcon("eye-slash", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M0.8 8L3.75 4.46A5.53 5.53 0 0 1 12.25 4.46L15.2 8L12.25 11.54A5.53 5.53 0 0 1 3.75 11.54Z"/> <path d="M6.06 6.06A2.74 2.74 0 0 1 9.94 9.94"/> <path d="M1 1L15 15"/> </g>');
var Eye = /* @__PURE__ */ createStrokeIcon("eye", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M0.85 8L3.88 4.29A5.47 5.47 0 0 1 12.12 4.29L15.15 8"/> <path d="M0.85 8L3.88 11.71A5.47 5.47 0 0 0 12.12 11.71L15.15 8"/> <circle cx="8" cy="8" r="2.27"/> </g>');
var FastBackward = /* @__PURE__ */ createStrokeIcon("fast-backward", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M12.01 5.42L9.05 7.86A0.18 0.18 0 0 0 9.05 8.14L14.84 12.92A0.18 0.18 0 0 0 15.13 12.78L15.13 3.22A0.18 0.18 0 0 0 14.84 3.08Z"/> <path d="M4.01 5.42L1.05 7.86A0.18 0.18 0 0 0 1.05 8.14L6.84 12.92A0.18 0.18 0 0 0 7.13 12.78L7.13 3.22A0.18 0.18 0 0 0 6.84 3.08Z"/> </g>');
var FastForward = /* @__PURE__ */ createStrokeIcon("fast-forward", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.02 5.42L6.95 7.86A0.18 0.18 0 0 1 6.95 8.14L1.22 12.91A0.18 0.18 0 0 1 0.93 12.78L0.93 3.22A0.18 0.18 0 0 1 1.22 3.09Z"/> <path d="M12.02 5.42L14.95 7.86A0.18 0.18 0 0 1 14.95 8.14L9.22 12.91A0.18 0.18 0 0 1 8.93 12.78L8.93 3.22A0.18 0.18 0 0 1 9.22 3.09Z"/> </g>');
var FileAdd = /* @__PURE__ */ createStrokeIcon("file-add", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M7.52 15.01H3.51A1 1 0 0 1 2.51 14.01V7.32A2 2 0 0 1 3.1 5.91L7.43 1.57A2 2 0 0 1 8.85 0.99H12.49A1 1 0 0 1 13.49 1.99V6.51"/> <path d="M9 0.99A1 1 0 0 0 8 1.99V5.51A1 1 0 0 1 7 6.51H3.51A1 1 0 0 0 2.51 7.51"/> <path d="M12.48 10L12.48 15.01"/> <path d="M9.97 12.51L14.99 12.51"/> </g>');
var FileArrowRightUp = /* @__PURE__ */ createStrokeIcon("file-arrow-right-up", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M6.51 15.01H3.51A1 1 0 0 1 2.51 14.01V7.32A2 2 0 0 1 3.1 5.91L7.43 1.57A2 2 0 0 1 8.85 0.99H12.49A1 1 0 0 1 13.49 1.99V5.97"/> <path d="M9 0.99A1 1 0 0 0 8 1.99V5.51A1 1 0 0 1 7 6.51H3.51A1 1 0 0 0 2.51 7.51"/> <path d="M10.99 9.49L15.01 9.49L15.01 13.49"/> <path d="M15.01 9.49L10 14.53"/> </g>');
var FileChevronsLeftRight = /* @__PURE__ */ createStrokeIcon("file-chevrons-left-right", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.48 15.01H3.51A1 1 0 0 1 2.51 14.01V7.32A2 2 0 0 1 3.1 5.91L7.43 1.57A2 2 0 0 1 8.85 0.99H12.49A1 1 0 0 1 13.49 1.99V6.99"/> <path d="M9 0.99A1 1 0 0 0 8 1.99V5.51A1 1 0 0 1 7 6.51H3.51A1 1 0 0 0 2.51 7.51"/> <path d="M9.49 10L7.02 12.51L9.49 15.01"/> <path d="M12 10L14.47 12.51L12 15.01"/> </g>');
var FileImage = /* @__PURE__ */ createStrokeIcon("file-image", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4 15.01H3.51A1 1 0 0 1 2.51 14.01V7.32A2 2 0 0 1 3.1 5.91L7.43 1.57A2 2 0 0 1 8.85 0.99H12.49A1 1 0 0 1 13.49 1.99V6.51"/> <path d="M9 0.99A1 1 0 0 0 8 1.99V5.51A1 1 0 0 1 7 6.51H3.51A1 1 0 0 0 2.51 7.51"/> <path d="M6.99 15.01L9.52 11.12L10.75 12.93L12.48 10L15.09 15.01Z"/> </g>');
var FileList = /* @__PURE__ */ createStrokeIcon("file-list", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M3.1 5.91L7.43 1.57A2 2 0 0 1 8.85 0.99H12.49A1 1 0 0 1 13.49 1.99V14.01A1 1 0 0 1 12.49 15.01H3.51A1 1 0 0 1 2.51 14.01V7.32A2 2 0 0 1 3.1 5.91Z"/> <path d="M9 0.99A1 1 0 0 0 8 1.99V5.51A1 1 0 0 1 7 6.51H3.51A1 1 0 0 0 2.51 7.51"/> <path d="M8 9.76L10.75 9.76"/> <path d="M8 12.27L10.75 12.27"/> <circle cx="5.49" cy="9.76" r="0.75" fill="currentColor" stroke="none"/> <circle cx="5.49" cy="12.27" r="0.75" fill="currentColor" stroke="none"/> </g>');
var FileLock = /* @__PURE__ */ createStrokeIcon("file-lock", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M6.03 15.01H3.51A1 1 0 0 1 2.51 14.01V7.32A2 2 0 0 1 3.1 5.91L7.43 1.57A2 2 0 0 1 8.85 0.99H12.49A1 1 0 0 1 13.49 1.99V5.49"/> <path d="M9 0.99A1 1 0 0 0 8 1.99V5.51A1 1 0 0 1 7 6.51H3.51A1 1 0 0 0 2.51 7.51"/> <path d="M9.41 11.49L14.59 11.49A0.43 0.43 0 0 1 15.01 11.92L15.01 14.59A0.43 0.43 0 0 1 14.59 15.01L9.41 15.01A0.43 0.43 0 0 1 8.99 14.59L8.99 11.92A0.43 0.43 0 0 1 9.41 11.49Z"/> <path d="M10.51 11.49L10.51 9.97A1.49 1.49 0 0 1 13.49 9.97L13.49 11.49"/> </g>');
var FilePdf = /* @__PURE__ */ createStrokeIcon("file-pdf", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.51 7.52V6.79A2 2 0 0 1 3.1 5.37L6.9 1.57A2 2 0 0 1 8.31 0.99H12.49A1 1 0 0 1 13.49 1.99V7.52"/> <path d="M8.5 0.99A1 1 0 0 0 7.5 1.99V5A1 1 0 0 1 6.5 6H3.51A1 1 0 0 0 2.51 7"/> <path d="M1.49 10.75L1.49 15.01"/> <path d="M1.49 10.75L2.99 10.75A1.25 1.25 0 0 1 2.99 13.25L1.49 13.25"/> <path d="M6.51 15.01L6.51 10.75L7.52 10.75A1.97 2.13 0 0 1 7.52 15.01L6.51 15.01"/> <path d="M11.76 10.75L11.76 15.01"/> <path d="M11.76 10.75L14.27 10.75"/> <path d="M11.76 13.25L14.03 13.25"/> </g>');
var FileText = /* @__PURE__ */ createStrokeIcon("file-text", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M3.1 5.91L7.43 1.57A2 2 0 0 1 8.85 0.99H12.49A1 1 0 0 1 13.49 1.99V14.01A1 1 0 0 1 12.49 15.01H3.51A1 1 0 0 1 2.51 14.01V7.32A2 2 0 0 1 3.1 5.91Z"/> <path d="M9 0.99A1 1 0 0 0 8 1.99V5.51A1 1 0 0 1 7 6.51H3.51A1 1 0 0 0 2.51 7.51"/> <path d="M5.23 9.76L10.75 9.76"/> <path d="M5.23 12.27L10.75 12.27"/> </g>');
var FileTypeAdobeIllustrator = /* @__PURE__ */ createStrokeIcon("file-type-adobe-illustrator", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M5.99 2.68L1.94 13.02"/> <path d="M5.99 2.68L10.06 13.02"/> <path d="M3.98 10.02L8.02 10.02"/> <path d="M12.99 6.99L12.99 13.01"/> <circle cx="12.99" cy="3.49" r="1.01" fill="currentColor" stroke="none"/> </g>');
var FileTypeAdobePhotoshop = /* @__PURE__ */ createStrokeIcon("file-type-adobe-photoshop", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M0.99 13.01V3.01H4.48A2.75 2.75 0 0 1 4.48 8.51H0.99"/> <path d="M14.95 7.26A2.52 1.8 0 1 0 11.56 9.25L13.46 9.77A2.52 1.8 0 1 1 10.07 11.76"/> </g>');
var FileTypeBabel = /* @__PURE__ */ createStrokeIcon("file-type-babel", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.2 15.08L8.09 1.95"/> <path d="M3.38 3.98A22 22 0 0 1 7.44 1.82A14 14 0 0 1 11.71 0.84A1.7 1.7 0 0 1 13.5 2.84A3.01 3.01 0 0 1 12.79 4.3A9 9 0 0 1 11.64 5.38A2.21 2.21 0 0 1 10.92 5.76A24.35 24.35 0 0 0 6.61 7.55"/> <path d="M9.64 6.53L10.77 6.66A1.3 1.3 0 0 1 11.73 8.64A6.5 6.5 0 0 1 9.94 10.51A24.2 24.2 0 0 1 2.91 13.86"/> </g>');
var FileTypeBazel = /* @__PURE__ */ createStrokeIcon("file-type-bazel", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.53 1.28L8 4.48L11.52 1.28L15.01 4.72L15.01 7.73L8 14.75L0.99 7.73L0.99 4.72Z"/> <path d="M8 4.52L11.48 8L8 11.48L4.52 8Z"/> <path d="M4.48 1L7.96 4.48L4.48 7.96L1 4.48Z"/> <path d="M11.52 1L15 4.48L11.52 7.96L8.04 4.48Z"/> <path d="M4.51 8.01L7.97 11.48L7.97 14.98L4.51 11.51Z"/> <path d="M11.49 8.01L8.03 11.48L8.03 14.98L11.49 11.51Z"/> <path d="M0.99 4.49L4.51 8.01L4.51 11.51L0.99 7.99Z"/> <path d="M15.01 4.49L11.49 8.01L11.49 11.51L15.01 7.99Z"/> </g>');
var FileTypeBevy = /* @__PURE__ */ createStrokeIcon("file-type-bevy", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8.88 4.25V3.77A2.31 2.31 0 0 1 12.69 2.01A7.45 7.45 0 0 1 15.06 2.55A6.78 6.78 0 0 1 13.32 4.4L14.22 6.07A4.69 4.69 0 0 1 14.15 10.87A6.58 6.58 0 0 1 10.59 13.65A15.33 15.33 0 0 1 6.53 14.43A9.22 9.22 0 0 1 3.97 14.2L7.4 13.15A2.45 2.45 0 0 0 9.15 10.96A1 1 0 0 0 8.43 9.94A10.57 10.57 0 0 0 5.15 9.53L0.95 9.74A11.35 11.35 0 0 1 7.09 6.55L3.38 4.91A10.03 10.03 0 0 1 8.88 4.25Z"/> <circle cx="11.31" cy="3.63" r="0.75" fill="currentColor" stroke="none"/> </g>');
var FileTypeBicep = /* @__PURE__ */ createStrokeIcon("file-type-bicep", "0 0 16 16", "currentColor", '<path d="M9.0667 0.32Q9.28 0.2133 9.5467 0.2667Q9.8133 0.32 9.9467 0.5333Q10.08 0.7467 10 1.0133Q9.92 1.28 9.7067 1.3867L8.2133 2.2933Q7.7867 2.5067 7.6533 2.96Q7.52 3.4133 7.76 3.8133Q8 4.2133 8.4533 4.3467Q8.9067 4.48 9.3333 4.2133L10.8267 3.36Q11.04 3.2 11.3067 3.28Q11.5733 3.36 11.68 3.5733Q11.7867 3.7867 11.7333 4.0533Q11.68 4.32 11.4667 4.4267L9.92 5.3333Q9.28 5.7067 8.48 5.6L7.5733 8.8533H12.2667Q12.9067 8.8533 13.4933 9.12Q14.08 9.3867 14.5333 9.8667Q14.9867 10.3467 15.2 10.9333Q15.4133 11.52 15.36 12.1867Q15.3067 12.8533 15.04 13.4133Q14.7733 13.9733 14.2667 14.4Q13.76 14.8267 13.1733 14.9867Q12.5867 15.1467 12 15.0933L2.8267 14.08H2.72Q1.76 13.8667 1.1467 13.0933Q0.5333 12.32 0.64 11.3067Q0.6933 10.56 1.1733 9.92L6.4 3.2533Q6.3467 2.6133 6.6667 2.08Q6.9867 1.5467 7.5733 1.1733ZM3.2533 10.1333Q2.72 10.1333 2.32 10.5067Q1.92 10.88 1.8667 11.4133Q1.8133 11.9467 2.16 12.3733Q2.5067 12.8 3.04 12.8533L12.0533 13.8667Q12.4267 13.92 12.8 13.8133Q13.1733 13.7067 13.4667 13.44Q13.76 13.1733 13.92 12.8267Q14.08 12.48 14.1067 12.1067Q14.1333 11.7333 14 11.36Q13.8667 10.9867 13.6 10.72Q13.3333 10.4533 12.9867 10.2933Q12.64 10.1333 12.2667 10.1333ZM3.5733 8.8533H6.2933L7.3067 5.12Q7.04 4.96 6.88 4.6933Z"/>');
var FileTypeBiomejs = /* @__PURE__ */ createStrokeIcon("file-type-biomejs", "0 0 16 16", "currentColor", '<path d="M4.43 10.93Q4.32 11.15 4.35 11.39Q4.37 11.63 4.61 11.79Q4.85 11.95 5.09 11.89Q5.33 11.84 5.49 11.63ZM8.69 7.52 8.53 8.16ZM9.01 8.16 8.43 7.95ZM14.93 13.01 14.4 13.33ZM8.37 10.13 7.73 9.92ZM7.68 10.45 7.52 11.09ZM7.57 1.76 7.04 1.44ZM8.43 1.76 7.89 2.08 14.4 13.33 15.47 12.69 8.96 1.44ZM14.51 13.76V13.12H1.39V14.4H14.51ZM3.84 8.21 4.37 8.53 8.11 2.08 7.04 1.44 3.31 7.95ZM0.91 13.23 1.55 13.28Q1.65 12.21 2.08 11.2Q2.56 10.08 3.36 9.33Q4.27 8.48 5.44 8.16Q6.83 7.79 8.53 8.16L8.8 6.93Q6.83 6.51 5.12 6.93Q3.63 7.36 2.51 8.43Q1.55 9.39 0.96 10.72Q0.43 11.89 0.27 13.17ZM9.01 8.16 8.43 7.95 7.73 9.92 8.96 10.35 9.6 8.37ZM7.68 10.45 7.84 9.87Q6.88 9.6 6.08 9.81Q5.07 10.03 4.43 10.93L5.49 11.63Q6.08 10.72 7.52 11.09ZM8.69 7.52 8.53 8.16Q8.48 8.16 8.45 8.08Q8.43 8 8.43 7.95L9.6 8.37Q9.76 7.89 9.52 7.47Q9.28 7.04 8.8 6.93ZM1.39 13.76V13.12Q1.44 13.12 1.49 13.17Q1.55 13.23 1.55 13.28L0.27 13.17Q0.21 13.65 0.56 14.03Q0.91 14.4 1.39 14.4ZM14.93 13.01 14.4 13.33Q14.35 13.23 14.37 13.17Q14.4 13.12 14.51 13.12V14.4Q14.93 14.4 15.23 14.13Q15.52 13.87 15.6 13.47Q15.68 13.07 15.47 12.69ZM8.37 10.13 7.73 9.92Q7.79 9.92 7.79 9.87H7.84L7.52 11.09Q7.95 11.2 8.37 10.99Q8.8 10.77 8.96 10.35ZM8.43 1.76 8.96 1.44Q8.75 1.07 8.37 0.93Q8 0.8 7.63 0.93Q7.25 1.07 7.04 1.44L8.11 2.08Q8.05 2.13 8 2.13Q7.95 2.13 7.89 2.08Z"/>');
var FileTypeBower = /* @__PURE__ */ createStrokeIcon("file-type-bower", "0 0 16 16", "currentColor", '<path d="M6.2933 1.0667Q6.9867 1.0667 7.6533 1.28Q8.32 1.4933 8.8533 1.92Q9.28 2.2933 9.5467 2.7733Q10.1867 2.88 11.1467 3.36L12.1067 3.8933Q12.32 4 12.4 4.2133Q12.48 4.4267 12.4 4.64Q12.32 4.8533 12.1067 4.96Q11.8933 5.0667 11.68 5.0133H11.4667Q11.2 5.0133 10.9333 5.0133Q10.2933 5.1733 9.92 5.6533L9.8133 6.0267Q11.36 6.2933 12.64 6.6133Q13.6533 6.8267 14.2933 7.04L14.9333 7.2533Q15.1467 7.3067 15.3067 7.4133L15.4667 7.5733Q15.5733 7.68 15.6267 7.84Q15.7867 8.4267 15.4133 9.1733Q15.04 9.92 14.2933 10.4Q12.6933 11.4133 10.0267 11.0933L10.6133 12.48Q10.72 12.6933 10.6667 12.9067Q10.5067 13.3867 10.1333 13.8133Q9.6 14.3467 8.8 14.6667Q8 14.9867 7.04 14.9333L6.2933 14.88Q5.9733 14.8267 5.8133 14.5067L5.3333 13.1733Q4.2133 13.3333 3.3067 12.9067Q2.4 12.48 1.7067 11.68Q1.0133 10.88 0.64 9.76Q0.2667 8.64 0.2667 7.4667Q0.2667 5.76 0.9067 4.48Q1.4933 3.3067 2.5067 2.4533Q3.36 1.76 4.4267 1.3867Q5.3867 1.0667 6.2933 1.0667ZM6.2933 2.2933Q5.6 2.2933 4.8533 2.56Q4 2.88 3.3067 3.4133Q2.5067 4.0533 2.08 5.0133Q1.5467 6.08 1.5467 7.4667Q1.5467 8.4267 1.84 9.3333Q2.1333 10.24 2.6667 10.88Q3.2 11.52 3.8933 11.7867Q4.5867 12.0533 5.44 11.8933H5.4933Q5.8667 11.7333 6.1333 12V12.0533Q6.2933 12.16 6.3467 12.32L6.8267 13.7067H7.0933Q7.7333 13.7067 8.32 13.4933Q9.0667 13.2267 9.3867 12.6933L8.3733 10.56Q8.2133 10.1867 8.48 9.8933Q8.7467 9.6 9.12 9.6533Q10.72 10.0267 11.9467 9.8667Q12.96 9.76 13.6 9.36Q14.24 8.96 14.4 8.3733L13.92 8.2133Q13.3333 8.0533 12.32 7.84Q10.8267 7.4667 9.0133 7.1467Q8.2133 8.0533 6.9333 8.5867Q6.6667 8.6933 6.4267 8.5867Q6.1867 8.48 6.08 8.24Q5.9733 8 6.08 7.76Q6.1867 7.52 6.4533 7.4133Q7.3067 7.04 7.92 6.48Q8.5333 5.92 8.7467 5.2267V5.1733Q8.8 4.9067 8.8 4.6933Q8.8 3.52 8.0533 2.9067Q7.3067 2.2933 6.2933 2.2933ZM6.1333 3.6267Q6.6133 3.6267 6.9067 3.92Q7.2 4.2133 7.2 4.6667Q7.2 5.12 6.9067 5.44Q6.6133 5.76 6.16 5.76Q5.7067 5.76 5.3867 5.44Q5.0667 5.12 5.0667 4.6667Q5.0667 4.2133 5.3867 3.92Q5.7067 3.6267 6.1333 3.6267Z"/>');
var FileTypeBun = /* @__PURE__ */ createStrokeIcon("file-type-bun", "0 0 16 16", "currentColor", '<path d="M6.6133 0.9067Q7.2533 0.48 8 0.48Q8.7467 0.48 9.3867 0.9067L12.9067 3.0933Q14.7733 4.2667 15.4933 6.2933Q16.2133 8.32 15.5467 10.3467Q14.88 12.3733 13.0667 13.6533Q10.7733 15.1467 8 15.1467Q5.2267 15.1467 2.9333 13.6533Q1.12 12.3733 0.4533 10.3467Q-0.2133 8.32 0.5067 6.2933Q1.2267 4.2667 3.0933 3.0933ZM8.7467 1.92Q8.3733 1.76 8 1.76Q7.6267 1.76 7.2533 1.92L3.7867 4.16Q2.24 5.0667 1.68 6.6933Q1.12 8.32 1.6267 9.9733Q2.1333 11.6267 3.6267 12.5867Q5.6 13.92 8 13.92Q10.4 13.92 12.3733 12.5867Q13.8667 11.6267 14.3733 9.9733Q14.88 8.32 14.32 6.6933Q13.76 5.0667 12.2133 4.16ZM8.7467 9.7067Q8.9067 9.44 9.1467 9.3867Q9.3867 9.3333 9.6 9.4667Q9.8133 9.6 9.8933 9.84Q9.9733 10.08 9.8133 10.2933Q9.5467 10.8267 9.0667 11.0933Q8.5867 11.36 8 11.36Q7.4133 11.36 6.9333 11.0933Q6.4533 10.8267 6.1867 10.2933Q6.0267 10.08 6.1067 9.84Q6.1867 9.6 6.4 9.4667Q6.6133 9.3333 6.8533 9.3867Q7.0933 9.44 7.2267 9.6533Q7.36 9.8667 7.5733 10Q7.7867 10.1333 8 10.1333Q8.2133 10.1333 8.4267 10Q8.64 9.8667 8.7467 9.7067ZM5.2267 6.5067Q5.6533 6.5067 5.9467 6.8Q6.24 7.0933 6.24 7.4933Q6.24 7.8933 5.9467 8.1867Q5.6533 8.48 5.2533 8.48Q4.8533 8.48 4.56 8.1867Q4.2667 7.8933 4.2667 7.4933Q4.2667 7.0933 4.56 6.8Q4.8533 6.5067 5.2267 6.5067ZM10.7733 6.5067Q11.1467 6.5067 11.44 6.8Q11.7333 7.0933 11.7333 7.4933Q11.7333 7.8933 11.44 8.1867Q11.1467 8.48 10.7467 8.48Q10.3467 8.48 10.0533 8.1867Q9.76 7.8933 9.76 7.4933Q9.76 7.0933 10.0533 6.8Q10.3467 6.5067 10.7733 6.5067Z"/>');
var FileTypeCPlusPlus = /* @__PURE__ */ createStrokeIcon("file-type-c-plus-plus", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.74 6.45Q4.16 5.49 2.83 5.49Q0.91 5.49 0.91 8Q0.91 10.51 2.83 10.51Q4.16 10.51 4.74 9.55"/> <path d="M8.24 6.22L8.24 9.78"/> <path d="M6.46 8L10.02 8"/> <path d="M13.25 6.22L13.25 9.78"/> <path d="M11.47 8L15.03 8"/> </g>');
var FileTypeCSharp = /* @__PURE__ */ createStrokeIcon("file-type-c-sharp", "0 0 16 16", "currentColor", '<path d="M4 3.36Q5.4933 3.36 6.5067 4.0533Q7.0933 4.48 7.52 5.1733Q7.68 5.3867 7.6 5.6533Q7.52 5.92 7.3067 6.0533Q7.0933 6.1867 6.8533 6.1067Q6.6133 6.0267 6.4533 5.8133Q6.1867 5.3333 5.8133 5.0667Q5.12 4.64 4.0533 4.64Q2.9867 4.64 2.3467 5.28Q1.5467 6.1867 1.5467 8Q1.5467 9.8133 2.3467 10.72Q2.9867 11.36 4.0533 11.36Q5.12 11.36 5.76 10.9333Q6.1333 10.72 6.4533 10.1867Q6.6133 9.9733 6.8533 9.8933Q7.0933 9.8133 7.3333 9.9733Q7.5733 10.1333 7.6267 10.3733Q7.68 10.6133 7.52 10.8267Q7.04 11.6267 6.4533 12Q5.4933 12.64 4 12.64Q3.3067 12.64 2.64 12.3733Q1.9733 12.1067 1.44 11.5733Q0.2667 10.3467 0.2667 8Q0.2667 5.6533 1.44 4.4267Q1.9733 3.8933 2.64 3.6267Q3.3067 3.36 4 3.36ZM14.4 3.4133Q14.6133 3.4667 14.7467 3.68Q14.88 3.8933 14.8267 4.1067L14.5067 5.6533H15.2533Q15.52 5.6533 15.68 5.84Q15.84 6.0267 15.84 6.2667Q15.84 6.5067 15.68 6.6667Q15.52 6.8267 15.2533 6.8267H14.24L13.7067 9.1733H14.5067Q14.72 9.1733 14.9067 9.3333Q15.0933 9.4933 15.0933 9.7333Q15.0933 9.9733 14.9067 10.16Q14.72 10.3467 14.5067 10.3467H13.4933L13.0667 12.1067Q13.0133 12.3733 12.8 12.5067Q12.5867 12.64 12.3733 12.5867Q12.16 12.5333 12.0267 12.32Q11.8933 12.1067 11.9467 11.8933L12.2667 10.3467H10.4533L10.08 12.1067Q10.0267 12.3733 9.8133 12.5067Q9.6 12.64 9.36 12.5867Q9.12 12.5333 8.9867 12.32Q8.8533 12.1067 8.9067 11.8933L9.28 10.3467H8.48Q8.2667 10.3467 8.08 10.16Q7.8933 9.9733 7.8933 9.7333Q7.8933 9.4933 8.08 9.3333Q8.2667 9.1733 8.48 9.1733H9.4933L10.0267 6.8267H9.2267Q9.0133 6.8267 8.8267 6.6667Q8.64 6.5067 8.64 6.2667Q8.64 6.0267 8.8267 5.84Q9.0133 5.6533 9.2267 5.6533H10.2933L10.6667 3.8933Q10.72 3.6267 10.9333 3.4933Q11.1467 3.36 11.3867 3.4133Q11.6267 3.4667 11.76 3.68Q11.8933 3.8933 11.84 4.1067L11.4667 5.6533H13.28L13.6533 3.8933Q13.7067 3.6267 13.92 3.4933Q14.1333 3.36 14.4 3.4133ZM10.72 9.1733H12.5333L13.0133 6.8267H11.2533Z"/>');
var FileTypeClojure = /* @__PURE__ */ createStrokeIcon("file-type-clojure", "0 0 16 16", "currentColor", '<path d="M8 0.3733Q10.08 0.3733 11.84 1.3867Q13.6 2.4 14.6133 4.16Q15.6267 5.92 15.6267 8Q15.6267 9.6 14.9867 11.04L14.4 12.1067Q13.3867 13.7067 11.68 14.6667Q9.9733 15.6267 7.9467 15.6267Q5.92 15.6267 4.16 14.6133Q2.4 13.6 1.3867 11.84Q0.3733 10.08 0.3733 8Q0.3733 6.8267 0.7467 5.6533L0.8533 5.3867L1.28 4.3733L1.6533 3.7333Q2.72 2.1867 4.4 1.28Q6.08 0.3733 8 0.3733ZM3.4133 4.5867Q2.9867 4.5867 2.56 4.6933Q1.6 6.1867 1.6 7.9467Q1.6 9.7067 2.48 11.1733Q3.36 12.64 4.8267 13.52Q6.2933 14.4 8 14.4Q9.28 14.4 10.4267 13.92Q11.5733 13.44 12.4267 12.5867Q11.2533 12.5333 10.24 12Q9.1733 12.5867 7.9733 12.5867Q6.7733 12.5867 5.7067 11.9733Q4.64 11.36 4.0267 10.2933Q3.4133 9.2267 3.4133 8Q3.4133 7.0933 3.76 6.2667Q4.1067 5.44 4.7467 4.8Q4.1067 4.5867 3.4133 4.5867ZM6.24 10.9333Q7.04 11.4133 8 11.4133Q8.5867 11.4133 9.1733 11.2Q8.32 10.4 7.8933 9.3333L7.7333 8.9067ZM8 1.6Q6.72 1.6 5.5733 2.08Q4.4267 2.56 3.5733 3.4133Q4.7467 3.4667 5.76 4Q6.8267 3.4133 8.0267 3.4133Q9.2267 3.4133 10.2933 4.0267Q11.36 4.64 11.9733 5.7067Q12.5867 6.7733 12.5867 8Q12.5867 8.9067 12.24 9.7333Q11.8933 10.56 11.2533 11.2Q11.8933 11.4133 12.5867 11.4133Q13.0133 11.4133 13.44 11.3067Q14.4 9.8133 14.4 8.0533Q14.4 6.2933 13.52 4.8267Q12.64 3.36 11.1733 2.48Q9.7067 1.6 8 1.6ZM8 4.5867Q7.4133 4.5867 6.8267 4.8Q7.68 5.6 8.1067 6.6667L8.96 8.9067Q9.3333 9.92 10.1867 10.6133Q10.7733 10.1333 11.0933 9.44Q11.4133 8.7467 11.4133 8Q11.4133 7.0933 10.96 6.2933Q10.5067 5.4933 9.7067 5.04Q8.9067 4.5867 8 4.5867ZM5.8133 5.3867Q5.2267 5.8667 4.9067 6.56Q4.5867 7.2533 4.5867 8Q4.5867 9.2267 5.3867 10.1867L7.2533 7.5733L7.04 7.0933Q6.6667 6.08 5.8133 5.3867Z"/>');
var FileTypeCrystal = /* @__PURE__ */ createStrokeIcon("file-type-crystal", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M5.89 1.01L12.91 2.83L15.12 9.71L9.81 14.88L3.04 13.17L0.91 6.41Z"/> <path d="M2.53 5.97L8.67 4.56"/> <path d="M8.51 5.01L6.93 11.39"/> <path d="M6.75 11.09L2.11 7.12"/> </g>');
var FileTypeCuda = /* @__PURE__ */ createStrokeIcon("file-type-cuda", "0 0 16 16", "currentColor", '<path d="M4.16 3.2533Q5.6 3.2533 6.56 4.1067Q7.2 4.6933 7.52 5.44Q7.6267 5.6533 7.52 5.8933Q7.4133 6.1333 7.1733 6.24Q6.9333 6.3467 6.6933 6.24Q6.4533 6.1333 6.3467 5.92Q6.1333 5.3867 5.7067 5.0667Q5.12 4.48 4.16 4.48Q2.8267 4.48 2.1067 5.4667Q1.3867 6.4533 1.3867 8Q1.3867 9.5467 2.1067 10.5333Q2.8267 11.52 4.16 11.52Q5.12 11.52 5.7067 10.9333Q6.1333 10.6133 6.3467 10.08Q6.4533 9.8667 6.6933 9.76Q6.9333 9.6533 7.1733 9.76Q7.4133 9.8667 7.52 10.1067Q7.6267 10.3467 7.52 10.56Q7.2 11.3067 6.56 11.8933Q5.6 12.7467 4.16 12.7467Q3.1467 12.7467 2.3733 12.3467Q1.6 11.9467 1.0667 11.2533Q0.1067 9.9733 0.1067 8Q0.1067 6.0267 1.0667 4.7467Q1.6 4.0533 2.3733 3.6533Q3.1467 3.2533 4.16 3.2533ZM15.2533 3.36Q15.52 3.36 15.7067 3.5467Q15.8933 3.7333 15.8933 4V9.3867Q15.8933 10.24 15.44 10.9867Q14.9867 11.7333 14.24 12.1867Q13.4933 12.64 12.6133 12.64Q11.7333 12.64 10.9867 12.1867Q10.24 11.7333 9.8133 10.9867Q9.3867 10.24 9.3867 9.3867V4Q9.3867 3.7333 9.5733 3.5467Q9.76 3.36 10 3.36Q10.24 3.36 10.4267 3.5467Q10.6133 3.7333 10.6133 4V9.3867Q10.6133 10.1867 11.2 10.7733Q11.7867 11.36 12.6133 11.36Q13.44 11.36 14.0267 10.7733Q14.6133 10.1867 14.6133 9.3867V4Q14.6133 3.7333 14.8 3.5467Q14.9867 3.36 15.2533 3.36Z"/>');
var FileTypeDart = /* @__PURE__ */ createStrokeIcon("file-type-dart", "0 0 16 16", "currentColor", '<path d="M7.3067 0.3733Q7.8933 0.1067 8.56 0.2133Q9.2267 0.32 9.6533 0.8L14.9333 6.08Q15.1467 6.24 15.1467 6.5067V11.7333Q15.1467 12 14.96 12.1867Q14.7733 12.3733 14.5067 12.3733H12.3733V14.5067Q12.3733 14.7733 12.1867 14.96Q12 15.1467 11.7333 15.1467H6.5067Q6.24 15.1467 6.08 14.9333L0.8 9.6533Q0.32 9.2267 0.2133 8.56Q0.1067 7.8933 0.3733 7.3067L2.4533 2.72Q2.5067 2.5067 2.72 2.4533ZM5.0667 12.2133 6.7733 13.8667H11.1467V12L3.8933 4.8ZM12 11.1467H13.8667V6.7733L12.2133 5.0667L4.8 3.8933ZM1.4933 7.7867Q1.3867 8.0533 1.44 8.32Q1.4933 8.5867 1.6533 8.8L3.5733 10.72L2.72 5.1733ZM8.8 1.6533Q8.5867 1.4933 8.32 1.44Q8.0533 1.3867 7.7867 1.4933L5.1733 2.72L10.72 3.5733Z"/>');
var FileTypeDocker = /* @__PURE__ */ createStrokeIcon("file-type-docker", "0 0 16 16", "currentColor", '<path d="M11.8933 6.0267Q12.1067 5.9733 12.3467 6.1067Q12.5867 6.24 12.5867 6.5067L13.0133 8.3733L14.88 8Q15.1467 7.9467 15.36 8.08Q15.5733 8.2133 15.6267 8.48Q15.68 8.7467 15.52 8.96Q15.36 9.1733 15.1467 9.2267L12.96 9.6533L12.7467 10.2933Q11.9467 12.5333 10 13.8933Q8.0533 15.2533 5.7067 15.2533Q4.2667 15.2533 3.04 14.5333Q1.8133 13.8133 1.0933 12.5867Q0.3733 11.36 0.3733 9.92V9.12Q0.3733 8.8533 0.56 8.6667Q0.7467 8.48 1.0133 8.48H11.7333L11.4133 6.72Q11.36 6.5067 11.4933 6.2667Q11.6267 6.0267 11.8933 6.0267ZM1.6 9.92Q1.6 11.04 2.16 11.9733Q2.72 12.9067 3.6533 13.44Q4.5867 13.9733 5.7067 13.9733Q7.68 13.9733 9.28 12.8533Q10.88 11.7333 11.5733 9.8667L11.6267 9.76H1.6ZM2.0267 5.0133Q2.24 5.0133 2.4267 5.1733Q2.6133 5.3333 2.6133 5.6V6.6133Q2.6133 6.88 2.4267 7.0667Q2.24 7.2533 2 7.2533Q1.76 7.2533 1.5733 7.0667Q1.3867 6.88 1.3867 6.6133V5.6Q1.3867 5.3333 1.5733 5.1733Q1.76 5.0133 2.0267 5.0133ZM4.48 3.4667Q4.7467 3.4667 4.9333 3.6533Q5.12 3.84 5.12 4.1067V6.6133Q5.12 6.88 4.9333 7.0667Q4.7467 7.2533 4.5067 7.2533Q4.2667 7.2533 4.08 7.0667Q3.8933 6.88 3.8933 6.6133V4.1067Q3.8933 3.84 4.08 3.6533Q4.2667 3.4667 4.48 3.4667ZM6.9867 1.4933Q7.2533 1.4933 7.44 1.68Q7.6267 1.8667 7.6267 2.1333V6.6133Q7.6267 6.88 7.44 7.0667Q7.2533 7.2533 6.9867 7.2533Q6.72 7.2533 6.56 7.0667Q6.4 6.88 6.4 6.6133V2.1333Q6.4 1.8667 6.56 1.68Q6.72 1.4933 6.9867 1.4933ZM9.4933 5.0133Q9.76 5.0133 9.9467 5.1733Q10.1333 5.3333 10.1333 5.6V6.6133Q10.1333 6.88 9.9467 7.0667Q9.76 7.2533 9.4933 7.2533Q9.2267 7.2533 9.04 7.0667Q8.8533 6.88 8.8533 6.6133V5.6Q8.8533 5.3333 9.04 5.1733Q9.2267 5.0133 9.4933 5.0133Z"/>');
var FileTypeEjs = /* @__PURE__ */ createStrokeIcon("file-type-ejs", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M6.06 3.99L1.03 8L6.06 12.01"/> <path d="M15.08 3.95L9.46 12.05"/> <circle cx="14.26" cy="11.23" r="1.27" fill="currentColor" stroke="none"/> <circle cx="10.26" cy="4.75" r="1.27" fill="currentColor" stroke="none"/> </g>');
var FileTypeElixir = /* @__PURE__ */ createStrokeIcon("file-type-elixir", "0 0 16 16", "currentColor", '<path d="M8.0533 0.48Q8.3733 0.2667 8.6933 0.4533Q9.0133 0.64 9.0133 1.0133Q9.0133 2.9867 9.4933 4.1067Q9.7067 4.6933 10.1333 5.1733Q10.3467 5.4933 10.9867 6.08L11.5733 6.6667Q12.32 7.4667 12.6933 8.2667Q13.2267 9.3333 13.2267 10.6667Q13.2267 12 12.64 13.0133Q12.16 13.92 11.2533 14.56Q10.5067 15.0933 9.6 15.36Q8.8 15.6267 8.0533 15.6267Q7.3067 15.6267 6.4533 15.36Q5.4933 15.0933 4.7467 14.5067Q3.84 13.8133 3.36 12.7467Q2.7733 11.6267 2.7733 10.1333Q2.7733 8.4267 3.36 6.72Q3.8933 5.28 4.8 3.9467Q5.5467 2.8267 6.5067 1.8133Q7.3067 1.0133 8.0533 0.48ZM7.84 2.2933Q6.72 3.36 5.8133 4.64Q4.0533 7.3067 4.0533 10.1333Q4.0533 12.3733 5.4933 13.4933Q6.08 13.9733 6.8267 14.1867Q7.4667 14.4 8.0267 14.4Q8.5867 14.4 9.28 14.1867Q9.9733 13.9733 10.5067 13.5467Q11.9467 12.5333 11.9467 10.72Q11.9467 9.6 11.5733 8.8Q11.3067 8.16 10.6667 7.52L10.1867 7.04Q9.4933 6.4 9.1733 5.9733Q8.64 5.3333 8.32 4.5867Q7.9467 3.68 7.84 2.2933Z"/>');
var FileTypeEslint = /* @__PURE__ */ createStrokeIcon("file-type-eslint", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.42 1.71L11.58 1.71L15.21 8L11.58 14.29L4.42 14.29L0.79 8Z"/> <path d="M8 4.47L11.04 6.24L11.04 9.76L8 11.53L4.96 9.76L4.96 6.24Z"/> </g>');
var FileTypeFSharp = /* @__PURE__ */ createStrokeIcon("file-type-f-sharp", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 0.8L15.2 8L8 15.2L0.8 8Z"/> <path d="M8 5.23L5.29 8L8 10.77"/> </g>');
var FileTypeFirebase = /* @__PURE__ */ createStrokeIcon("file-type-firebase", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8.06 0.96A23.61 23.61 0 0 1 11.86 4.92A7.79 7.79 0 0 1 13.33 11.16A4.77 4.77 0 0 1 10.34 14.55A5.68 5.68 0 0 1 3.13 12.13A6.85 6.85 0 0 1 2.97 6.14L6.03 6.5A9.31 9.31 0 0 1 8.06 0.96Z"/> </g>');
var FileTypeGeckodriver = /* @__PURE__ */ createStrokeIcon("file-type-geckodriver", "0 0 16 16", "currentColor", '<path d="M6.56 0.5333Q8.7467 0.1067 10.8267 0.9067Q11.4133 0.4267 12.2133 0.4267Q13.0133 0.4267 13.6533 1.04Q14.2933 1.6533 14.2933 2.5333Q14.2933 3.4133 13.6533 4.0533Q13.0133 4.6933 12.1333 4.6933Q11.2533 4.6933 10.64 4.0533Q10.0267 3.4133 10.0267 2.56Q10.0267 2.2933 10.1333 1.9733Q8.48 1.44 6.8267 1.76Q4.8 2.1333 3.3867 3.6Q1.9733 5.0667 1.68 7.0933Q1.3867 9.12 2.3467 10.9333Q3.3067 12.7467 5.12 13.68Q6.9333 14.6133 8.96 14.2933Q10.9867 13.9733 12.4267 12.5867Q13.6 11.4133 14.08 9.8667H11.04Q10.8267 10.5067 10.2667 10.9333Q9.7067 11.36 9.0133 11.36Q8.1067 11.36 7.4933 10.72Q6.88 10.08 6.88 9.2Q6.88 8.32 7.4933 7.7067Q8.1067 7.0933 9.0133 7.0933Q9.7067 7.0933 10.2667 7.52Q10.8267 7.9467 11.04 8.5867H14.88Q15.1467 8.5867 15.3333 8.7733Q15.52 8.96 15.52 9.2267V9.3867Q15.04 11.7867 13.3067 13.4667Q11.5733 15.1467 9.1467 15.52Q6.72 15.8933 4.5333 14.8Q2.3467 13.7067 1.2267 11.52Q0.1067 9.3333 0.4533 6.9067Q0.8 4.48 2.48 2.72Q4.16 0.96 6.56 0.5333ZM9.0133 8.3733Q8.64 8.3733 8.3733 8.6133Q8.1067 8.8533 8.1067 9.2267Q8.1067 9.6 8.3733 9.84Q8.64 10.08 9.0133 10.08Q9.3867 10.08 9.6267 9.84Q9.8667 9.6 9.8667 9.2267Q9.8667 8.8533 9.6267 8.6133Q9.3867 8.3733 9.0133 8.3733ZM12.16 1.6533Q11.7867 1.6533 11.5467 1.92Q11.3067 2.1867 11.3067 2.56Q11.3067 2.9333 11.5467 3.1733Q11.7867 3.4133 12.16 3.4133Q12.5333 3.4133 12.7733 3.1733Q13.0133 2.9333 13.0133 2.56Q13.0133 2.1867 12.7733 1.92Q12.5333 1.6533 12.16 1.6533Z"/>');
var FileTypeGitMeta = /* @__PURE__ */ createStrokeIcon("file-type-git-meta", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8.71 1.19L14.81 7.29A1 1 0 0 1 14.81 8.71L8.71 14.81A1 1 0 0 1 7.29 14.81L1.19 8.71A1 1 0 0 1 1.19 7.29L7.29 1.19A1 1 0 0 1 8.71 1.19Z"/> <path d="M5.5 2.98L10.74 8.22"/> <path d="M8 5.48V10.99"/> </g>');
var FileTypeGo = /* @__PURE__ */ createStrokeIcon("file-type-go", "0 0 16 16", "currentColor", '<path d="M8.8533 6.1867Q9.3867 5.2267 10.2933 4.64Q11.2 4.0533 12.1867 3.9733Q13.1733 3.8933 14.0533 4.4267Q14.9333 4.96 15.36 5.8667Q15.7867 6.7733 15.7333 7.8133Q15.68 8.8533 15.1467 9.8133Q14.6133 10.7733 13.7067 11.36Q12.8 11.9467 11.8133 12.0267Q10.8267 12.1067 9.9467 11.5733Q9.0667 11.04 8.64 10.1333Q8.2133 9.2267 8.2667 8.1867Q8.32 7.1467 8.8533 6.1867ZM2.5067 4.5333Q3.7867 3.7867 5.12 4.0533Q6.1867 4.32 6.9333 5.1733Q7.0933 5.3333 7.0667 5.6Q7.04 5.8667 6.8533 6.0267Q6.6667 6.1867 6.4 6.16Q6.1333 6.1333 5.9733 5.9733Q5.5467 5.44 4.8533 5.28Q4 5.12 3.12 5.6Q2.24 6.08 1.7867 7.0667Q1.3333 8.0533 1.5467 8.9867Q1.76 9.92 2.4267 10.4Q3.0933 10.88 4 10.72Q4.9067 10.56 5.6533 9.76Q6.08 9.28 6.2933 8.64H4.2667Q4 8.64 3.8133 8.4533Q3.6267 8.2667 3.6267 8Q3.6267 7.7333 3.8133 7.5467Q4 7.36 4.2667 7.36L7.2533 7.4133Q7.4133 7.4667 7.5733 7.6267Q7.7333 7.7867 7.7333 8.1067Q7.52 9.4933 6.56 10.5867Q5.6 11.68 4.2133 11.9467Q2.8267 12.2133 1.7067 11.44Q0.5867 10.6667 0.32 9.28Q0.0533 7.8933 0.6667 6.56Q1.28 5.2267 2.5067 4.5333ZM13.44 5.4933Q12.64 5.0133 11.6 5.3867Q10.56 5.76 9.9467 6.8267Q9.3333 7.8933 9.5467 8.96Q9.76 10.0267 10.56 10.5067Q11.36 10.9867 12.4 10.6133Q13.44 10.24 14.0533 9.1733Q14.6667 8.1067 14.4533 7.04Q14.24 5.9733 13.44 5.4933Z"/>');
var FileTypeGodot = /* @__PURE__ */ createStrokeIcon("file-type-godot", "0 0 16 16", "currentColor", '<path d="M11.1467 0.64Q11.4133 0.7467 11.5467 0.96Q11.68 1.1733 11.6267 1.44L11.2533 2.6133Q11.68 2.7733 12.1067 2.9867L13.2267 3.6267Q13.7067 3.84 14.08 4.2667L14.72 3.36Q14.88 3.2 15.1467 3.1467Q15.4133 3.0933 15.6267 3.2533Q15.84 3.4133 15.8667 3.6533Q15.8933 3.8933 15.7333 4.1067L14.8267 5.3867Q15.1467 6.08 15.1467 6.7733V11.3067Q15.1467 12.48 14.4267 13.44Q13.7067 14.4 12.5867 14.7733L11.7333 14.9867Q9.92 15.5733 8 15.5733Q6.08 15.5733 4.2667 14.9867L3.4133 14.7733Q2.2933 14.4 1.5733 13.44Q0.8533 12.48 0.8533 11.3067V6.7733Q0.8533 6.08 1.1733 5.3867L0.2667 4.1067Q0.1067 3.8933 0.1333 3.6533Q0.16 3.4133 0.3733 3.2533Q0.5867 3.0933 0.8533 3.1467Q1.12 3.2 1.28 3.36L1.92 4.2667Q2.2933 3.84 2.7733 3.6267L3.8933 2.9867Q4.32 2.7733 4.7467 2.6133L4.3733 1.44Q4.32 1.1733 4.4533 0.96Q4.5867 0.7467 4.8267 0.6667Q5.0667 0.5867 5.3067 0.72Q5.5467 0.8533 5.6 1.0667L5.92 2.24Q8 1.7067 10.08 2.24L10.4 1.0667Q10.4533 0.8533 10.6933 0.72Q10.9333 0.5867 11.1467 0.64ZM12.5867 11.04V12Q12.5867 12.2133 12.4533 12.3733Q12.32 12.5333 12.1067 12.5867L9.6 13.0667Q9.3333 13.12 9.12 12.9333Q8.9067 12.7467 8.9067 12.48V11.84H7.0933V12.48Q7.0933 12.7467 6.88 12.9333Q6.6667 13.12 6.4 13.0667L3.8933 12.5867Q3.68 12.5333 3.5467 12.3733Q3.4133 12.2133 3.4133 12V11.04L2.1333 10.88V11.3067Q2.1333 12.0533 2.5867 12.6933Q3.04 13.3333 3.7867 13.5467L4.64 13.8133Q6.2933 14.2933 8 14.2933Q9.7067 14.2933 11.36 13.8133L12.2133 13.5467Q12.96 13.3333 13.4133 12.6933Q13.8667 12.0533 13.8667 11.3067V10.88ZM10.1867 3.5733Q8 2.88 5.8133 3.5733L5.6 3.6267Q5.0133 3.7867 4.48 4.1067L3.36 4.6933Q2.7733 5.0133 2.4533 5.5733Q2.1333 6.1333 2.1333 6.7733V9.76L4.0533 9.92Q4.2667 9.9733 4.4267 10.1333Q4.5867 10.2933 4.5867 10.5067V11.52L5.92 11.7867V11.2533Q5.92 10.9867 6.08 10.8267Q6.24 10.6667 6.5067 10.6667H9.4933Q9.76 10.6667 9.92 10.8267Q10.08 10.9867 10.08 11.2533V11.7867L11.4133 11.52V10.5067Q11.4133 10.2933 11.5733 10.1333Q11.7333 9.9733 11.9467 9.92L13.8667 9.76V6.7733Q13.8667 6.1333 13.5467 5.5733Q13.2267 5.0133 12.64 4.6933L11.52 4.1067Q10.9867 3.7867 10.4 3.6267ZM8 6.88Q8.2667 6.88 8.4533 7.0667Q8.64 7.2533 8.64 7.52V9.0133Q8.64 9.28 8.4533 9.44Q8.2667 9.6 8 9.6Q7.7333 9.6 7.5467 9.44Q7.36 9.28 7.36 9.0133V7.52Q7.36 7.2533 7.5467 7.0667Q7.7333 6.88 8 6.88ZM5.0133 6.7733Q5.44 6.7733 5.7333 7.0667Q6.0267 7.36 6.0267 7.76Q6.0267 8.16 5.7333 8.4533Q5.44 8.7467 5.0133 8.7467Q4.5867 8.7467 4.2933 8.4533Q4 8.16 4 7.76Q4 7.36 4.2933 7.0667Q4.5867 6.7733 5.0133 6.7733ZM10.9867 6.7733Q11.4133 6.7733 11.7067 7.0667Q12 7.36 12 7.76Q12 8.16 11.7067 8.4533Q11.4133 8.7467 10.9867 8.7467Q10.56 8.7467 10.2933 8.4533Q10.0267 8.16 10.0267 7.76Q10.0267 7.36 10.2933 7.0667Q10.56 6.7733 10.9867 6.7733Z"/>');
var FileTypeGrails = /* @__PURE__ */ createStrokeIcon("file-type-grails", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.51 2.51H13.49L13.11 3.6A4.87 4.87 0 0 1 8 7.02A4.87 4.87 0 0 1 2.89 3.6Z"/> <path d="M8 7.02V13.49M5.97 13.49H10.03"/> <path d="M0.77 6.99A3.24 3.24 0 0 0 4 9.48V10.99"/> <path d="M15.23 6.99A3.24 3.24 0 0 1 12 9.48V10.99"/> </g>');
var FileTypeGraphql = /* @__PURE__ */ createStrokeIcon("file-type-graphql", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8.27 1.03L14 4.34A0.54 0.54 0 0 1 14.27 4.81V11.42A0.54 0.54 0 0 1 14 11.88L8.27 15.19A0.54 0.54 0 0 1 7.73 15.19L2 11.88A0.54 0.54 0 0 1 1.73 11.42V4.81A0.54 0.54 0 0 1 2 4.34L7.73 1.03A0.54 0.54 0 0 1 8.27 1.03Z"/> <path d="M8 1.62L13.64 11.36H2.36Z"/> </g>');
var FileTypeGroovy = /* @__PURE__ */ createStrokeIcon("file-type-groovy", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 3.39L9.7 6.66H15.29L10.78 8.77L12.44 12.1L8 10.02L3.56 12.1L5.22 8.77L0.71 6.66H6.3Z"/> </g>');
var FileTypeGrunt = /* @__PURE__ */ createStrokeIcon("file-type-grunt", "0 0 16 16", "currentColor", '<path d="M10.6133 0.2667Q11.9467 -0.1067 13.4933 0.64Q13.6533 0.6933 13.76 0.8533Q13.8667 1.0133 13.8667 1.2Q13.8667 1.3867 13.76 1.5467Q13.6533 1.7067 13.44 1.7867Q13.2267 1.8667 13.1467 2.1067Q13.0667 2.3467 13.0933 2.6667Q13.12 2.9867 13.28 3.36L13.3867 3.6267Q13.6533 4.0533 13.76 4.5333Q13.9733 5.44 13.76 6.24Q13.5467 6.8267 13.12 7.4667L12.5333 8.2667Q12.32 8.5867 12.32 8.8V10.4533Q12.64 10.1333 12.8533 9.76L13.0667 9.4933Q13.2267 9.1733 13.5733 9.1733Q13.92 9.1733 14.1333 9.44L13.6 9.8133L14.1333 9.44L14.3467 9.8667Q14.56 10.2933 14.6667 10.7733Q15.04 12.4267 14.1333 13.7067Q13.7067 14.2933 12.8533 14.6133Q12.2667 14.88 11.4667 14.9867Q10.9333 15.0933 10.3467 15.0933H9.9733Q9.12 15.7867 8 15.7867Q6.88 15.7867 6.0267 15.0933H5.6533Q5.0667 15.0933 4.48 14.9867Q3.7333 14.88 3.0933 14.6133Q2.2933 14.2933 1.8667 13.7067Q0.96 12.4267 1.3333 10.7733Q1.44 10.2933 1.6533 9.8667L1.8667 9.44L2.4 9.8133L1.8667 9.44Q2.08 9.1733 2.4267 9.1733Q2.7733 9.1733 2.9333 9.4933L3.1467 9.76Q3.36 10.1333 3.6267 10.4533V8.8Q3.6267 8.5867 3.4667 8.2667L2.88 7.4667Q2.4 6.8267 2.24 6.24Q2.0267 5.44 2.24 4.5333Q2.3467 4.0533 2.6133 3.6267L2.72 3.36Q2.88 2.9867 2.9067 2.6667Q2.9333 2.3467 2.8533 2.1067Q2.7733 1.8667 2.56 1.7867Q2.3467 1.7067 2.24 1.5467Q2.1333 1.3867 2.1333 1.2Q2.1333 1.0133 2.24 0.8533Q2.3467 0.6933 2.5067 0.64Q4.0533 -0.1067 5.3867 0.2667Q6.2933 0.5867 6.8267 1.2267L6.88 1.28Q7.4133 1.1733 7.9733 1.1733Q8.5333 1.1733 9.12 1.3333L9.1733 1.2267Q9.7067 0.5867 10.6133 0.2667ZM6.24 12.2667Q6.08 12.2667 6 12.3733Q5.92 12.48 5.9733 12.64L6.3467 13.44Q6.56 13.9733 7.0133 14.2667Q7.4667 14.56 8 14.56Q8.5333 14.56 8.9867 14.2667Q9.44 13.9733 9.6533 13.44L10.0267 12.64Q10.08 12.48 10 12.3733Q9.92 12.2667 9.76 12.2667ZM2.56 11.0933Q2.2933 12.16 2.88 12.96Q3.0933 13.28 3.5733 13.4667Q4.0533 13.6533 4.6933 13.76L5.12 13.8133L4.8 13.12Q4.6933 12.8533 4.6933 12.5333Q3.68 12.2667 2.7733 11.3067ZM13.2267 11.3067Q12.32 12.2667 11.3067 12.5333Q11.3067 12.8533 11.2 13.12L10.88 13.8133L11.3067 13.76Q11.9467 13.6533 12.4267 13.4667Q12.9067 13.28 13.0667 12.96Q13.6533 12.16 13.44 11.0933ZM7.9467 2.4Q7.0933 2.4 6.24 2.7733Q6.72 3.04 7.2 3.4133Q7.4133 3.5733 7.44 3.84Q7.4667 4.1067 7.3067 4.2933Q7.1467 4.48 6.88 4.5333Q6.6133 4.5867 6.4533 4.3733Q5.8133 3.8933 5.2267 3.7333Q4.7467 3.6267 4.3733 3.76Q4 3.8933 3.76 4.1867Q3.52 4.48 3.4667 4.8Q3.3067 5.3867 3.4667 5.92Q3.5733 6.2933 3.8933 6.72L4.5333 7.5733Q4.9067 8.2133 4.9067 8.8V11.2533Q5.0667 11.3067 5.28 11.36Q5.7067 10.9867 6.24 10.9867H9.76Q10.2933 10.9867 10.72 11.36Q10.9333 11.3067 11.0933 11.2533V8.8Q11.0933 8.2133 11.4667 7.5733L12.1067 6.72Q12.4267 6.2933 12.5333 5.92Q12.6933 5.3867 12.5333 4.8Q12.48 4.48 12.24 4.1867Q12 3.8933 11.6267 3.76Q11.2533 3.6267 10.7733 3.7333Q10.1867 3.8933 9.5467 4.3733Q9.3867 4.5867 9.12 4.5333Q8.8533 4.48 8.6933 4.2933Q8.5333 4.1067 8.56 3.84Q8.5867 3.5733 8.8 3.4133Q9.2267 3.04 9.7067 2.8267Q8.8 2.4 7.9467 2.4ZM5.44 5.2267 5.5467 5.28 5.8133 5.3867Q6.0267 5.4933 6.2933 5.6533Q7.04 6.1867 7.4667 6.88Q7.5733 7.0933 7.52 7.3333Q7.4667 7.5733 7.2533 7.7067Q7.04 7.84 6.7733 7.7867Q6.5067 7.7333 6.4 7.52Q6.1333 7.04 5.6 6.72L5.0133 6.4Q4.8 6.2933 4.7467 6.08Q4.6933 5.8667 4.7733 5.6533Q4.8533 5.44 5.04 5.3333Q5.2267 5.2267 5.44 5.2267ZM10.56 5.2267Q10.7733 5.2267 10.96 5.3333Q11.1467 5.44 11.2267 5.6533Q11.3067 5.8667 11.2533 6.08Q11.2 6.2933 10.9867 6.4L10.4 6.72Q9.8667 7.04 9.6 7.52Q9.4933 7.7333 9.2267 7.7867Q8.96 7.84 8.7467 7.7067Q8.5333 7.5733 8.48 7.3333Q8.4267 7.0933 8.5333 6.88Q8.96 6.1867 9.7067 5.6533Q9.9733 5.4933 10.1867 5.3867ZM5.0133 1.4933Q4.5333 1.3333 3.9467 1.44L4.0533 1.6533Q4.2133 2.0267 4.16 2.5067H4.32L4.6933 2.24Q5.0133 1.9733 5.44 1.8133L5.5467 1.7067Q5.3333 1.5467 5.0133 1.4933ZM12.0533 1.44Q11.4667 1.3333 10.9867 1.4933Q10.6667 1.6 10.4 1.76L10.4533 1.8133Q10.88 1.9733 11.2 2.24L11.5733 2.5067H11.84Q11.7867 2.0267 11.9467 1.6533Z"/>');
var FileTypeGulp = /* @__PURE__ */ createStrokeIcon("file-type-gulp", "0 0 16 16", "currentColor", '<path d="M9.3867 0.5333Q10.56 0.1067 11.52 0.7467Q12.64 1.4933 13.0667 2.7733Q13.12 3.04 13.0133 3.28Q12.9067 3.52 12.6667 3.6Q12.4267 3.68 12.1867 3.5467Q11.9467 3.4133 11.8933 3.1467Q11.5733 2.2933 10.8267 1.8133Q10.4 1.4933 9.7867 1.7067Q9.1733 1.92 8.48 2.56Q7.7867 3.2 7.0933 4.16Q6.56 4.9067 6.2133 5.6Q5.8667 6.2933 5.4933 7.2Q5.12 8.2133 4.9067 9.1733Q4.6933 10.2933 4.7467 11.04Q4.8 11.7867 5.0667 12.0533Q5.3333 12.32 5.8133 12.2133Q6.4533 12.0533 7.2267 11.44Q8 10.8267 8.7733 9.84Q9.5467 8.8533 10.1333 7.7867L10.5067 6.5067Q10.56 6.24 10.8 6.1333Q11.04 6.0267 11.28 6.1067Q11.52 6.1867 11.6533 6.4Q11.7867 6.6133 11.7333 6.88L9.28 15.2Q9.1733 15.4133 8.96 15.5467Q8.7467 15.68 8.5067 15.6Q8.2667 15.52 8.1333 15.3067Q8 15.0933 8.0533 14.8267L9.0667 11.4133Q8.5333 12 8 12.4267Q6.9867 13.2267 6.08 13.44Q4.96 13.6533 4.16 12.9067Q3.5733 12.32 3.4667 11.0933Q3.4667 10.1867 3.7333 8.96Q3.9467 7.8933 4.32 6.7733Q4.6933 5.76 5.0933 5.0133Q5.4933 4.2667 6.08 3.4133Q6.8267 2.4 7.5733 1.7067Q8.5333 0.8 9.3867 0.5333Z"/>');
var FileTypeHaml = /* @__PURE__ */ createStrokeIcon("file-type-haml", "0 0 16 16", "currentColor", '<path d="M4.9067 0.2667Q5.12 0.2133 5.3067 0.32Q5.4933 0.4267 5.6 0.64L7.5733 4.5333L11.52 1.7067Q11.7333 1.5467 11.9733 1.6Q12.2133 1.6533 12.3733 1.8667L13.76 3.7333Q13.92 3.9467 13.8933 4.1867Q13.8667 4.4267 13.6533 4.5867L12.5333 5.44Q12.2133 5.8133 12.08 6.4267Q11.9467 7.04 12.16 7.68Q12.2667 7.8933 12.48 8.1067Q12.6933 8.2133 13.0667 8.4267L13.2267 8.48Q13.8667 8.8 14.1333 9.12Q14.6133 9.6533 14.6133 10.3467Q14.6133 10.9333 14.2933 11.3333Q13.9733 11.7333 13.4933 12Q12.5333 12.48 11.3067 12.4267Q10.5067 12.32 9.7067 11.9467Q8.9067 11.5733 8.32 10.88L7.7333 14.4533Q7.68 14.8267 7.3867 15.0667Q7.0933 15.3067 6.72 15.36H6.5067Q4.9067 15.52 3.52 14.6667Q3.2 14.5067 3.0667 14.1867Q2.9333 13.8667 3.04 13.4933L4.64 7.6267L2.1867 2.24Q2.08 2.0267 2.16 1.7867Q2.24 1.5467 2.4533 1.44ZM3.5733 2.2933 5.8667 7.3067Q5.9733 7.52 5.92 7.7333L4.2667 13.7067Q5.28 14.24 6.4 14.1333H6.5067L7.6267 7.84Q7.68 7.68 7.84 7.5733L12.4267 4L11.7333 3.0933L7.68 5.9733Q7.4667 6.1333 7.1733 6.08Q6.88 6.0267 6.7733 5.76L4.7467 1.7067ZM8.8 8.4267 8.6933 8.8533Q8.96 9.92 9.76 10.56Q10.4533 11.0933 11.3867 11.1733Q12.32 11.2533 12.9067 10.9333Q13.3867 10.6667 13.3867 10.4Q13.3867 10.1333 13.2267 9.9733Q13.0667 9.8133 12.64 9.6L12.5333 9.5467Q12 9.28 11.7867 9.12Q11.2 8.6933 10.9867 8.1067Q10.7733 7.52 10.7733 6.8267Z"/>');
var FileTypeHandlebars = /* @__PURE__ */ createStrokeIcon("file-type-handlebars", "0 0 16 16", "currentColor", '<path d="M8.1067 3.68Q8.5867 2.9867 9.3067 2.6933Q10.0267 2.4 10.8 2.56Q11.5733 2.72 12.16 3.3067L14.5067 5.6533Q14.72 5.3333 14.6933 4.9333Q14.6667 4.5333 14.4533 4.2133L14.24 3.84Q14.08 3.6267 14.1333 3.3867Q14.1867 3.1467 14.4 2.9867Q14.6133 2.8267 14.88 2.88Q15.1467 2.9333 15.2533 3.1467L15.52 3.52Q15.9467 4.2133 15.9467 5.0133Q15.9467 5.8133 15.4667 6.4533L15.4133 6.56Q14.88 7.3067 14 7.5733Q13.12 7.84 12.2667 7.4667L8.64 5.92V13.9733Q8.64 14.24 8.4533 14.4267Q8.2667 14.6133 8 14.6133Q7.7333 14.6133 7.5467 14.4267Q7.36 14.24 7.36 13.9733V5.92L3.7333 7.4667Q2.88 7.84 2 7.5733Q1.12 7.3067 0.5867 6.56L0.5333 6.4533Q0.0533 5.8133 0.0533 5.0133Q0.0533 4.2133 0.48 3.52L0.7467 3.1467Q0.8533 2.9333 1.12 2.88Q1.3867 2.8267 1.6 2.9867Q1.8133 3.1467 1.8667 3.3867Q1.92 3.6267 1.76 3.84L1.5467 4.2133Q1.3333 4.5333 1.3067 4.9333Q1.28 5.3333 1.4933 5.6533L3.84 3.3067Q4.4267 2.72 5.2 2.56Q5.9733 2.4 6.6933 2.6933Q7.4133 2.9867 7.8933 3.68L8 3.8933ZM6.8267 4.3733Q6.4533 3.84 5.8133 3.7867Q5.1733 3.7333 4.6933 4.16L2.5067 6.4Q2.88 6.4533 3.2533 6.2933L7.04 4.6933ZM11.3067 4.16Q10.8267 3.7333 10.1867 3.7867Q9.5467 3.84 9.1733 4.3733L8.96 4.6933L12.7467 6.2933Q13.12 6.4533 13.4933 6.4Z"/>');
var FileTypeHaskell = /* @__PURE__ */ createStrokeIcon("file-type-haskell", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.29 2.52L4.83 8L1.29 13.52"/> <path d="M4.91 2.52L12.19 13.52"/> <path d="M8.03 9.04L4.91 13.52"/> <path d="M13.01 9.36L14.99 9.36"/> <path d="M10.99 6.64L14.99 6.64"/> </g>');
var FileTypeIonic = /* @__PURE__ */ createStrokeIcon("file-type-ionic", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M9.5 1.26A7.01 7.01 0 1 0 14.87 6.74"/> <circle cx="8" cy="8.11" r="3.01"/> <circle cx="13.01" cy="3.12" r="1.52" fill="currentColor" stroke="none"/> </g>');
var FileTypeJava = /* @__PURE__ */ createStrokeIcon("file-type-java", "0 0 16 16", "currentColor", '<path d="M3.04 13.49Q3.04 13.49 3.04 13.49L2.77 13.65Q2.72 13.71 2.69 13.76Q2.67 13.81 2.72 13.92Q2.72 13.92 2.75 13.97Q2.77 14.03 2.99 14.08Q3.47 14.29 4.27 14.4Q5.49 14.56 8 14.56Q10.13 14.56 11.89 14.13Q12.43 13.97 12.85 13.81L13.17 13.71Q13.39 13.6 13.63 13.68Q13.87 13.76 13.97 13.97Q14.08 14.19 14.05 14.4Q14.03 14.61 13.81 14.77L13.71 14.83L13.33 14.99Q12.8 15.2 12.21 15.31Q10.29 15.79 8 15.79Q5.44 15.79 4.11 15.63Q3.15 15.52 2.56 15.25Q1.65 14.88 1.49 14.24Q1.33 13.71 1.49 13.33Q1.65 12.96 1.97 12.69Q2.19 12.53 2.45 12.37L2.67 12.32Q2.93 12.21 3.15 12.35Q3.36 12.48 3.44 12.72Q3.52 12.96 3.41 13.17Q3.31 13.39 3.04 13.49ZM9.76 11.84Q9.97 11.73 10.21 11.84Q10.45 11.95 10.56 12.16Q10.67 12.37 10.59 12.59Q10.51 12.8 10.35 12.91L10.19 13.01L9.55 13.17Q8.75 13.33 7.79 13.33Q7.09 13.33 6.29 13.28L5.71 13.17Q5.44 13.17 5.28 12.96Q5.12 12.75 5.17 12.51Q5.23 12.27 5.39 12.11Q5.55 11.95 5.76 11.95L6.45 12.05Q7.15 12.11 7.79 12.11Q8.59 12.11 9.28 11.95L9.76 11.84ZM12 8.32Q12.11 8.05 12.32 7.95Q12.53 7.84 12.8 7.89L13.01 8Q13.28 8.11 13.49 8.27Q14.24 8.8 14.24 9.65Q14.35 10.67 13.44 11.52Q13.17 11.73 12.85 11.95L12.59 12.11Q12.37 12.21 12.11 12.13Q11.84 12.05 11.73 11.84Q11.63 11.63 11.71 11.36Q11.79 11.09 12 10.99L12.16 10.88Q12.43 10.77 12.59 10.61Q13.07 10.13 13.01 9.71Q13.01 9.49 12.75 9.28L12.37 9.12H12.43Q12.16 9.01 12.05 8.8Q11.95 8.59 12 8.32ZM4 7.79Q4.21 7.73 4.45 7.87Q4.69 8 4.75 8.27Q4.8 8.53 4.67 8.75Q4.53 8.96 4.27 9.01L4 9.17L4.05 9.28Q4 9.28 4.05 9.31Q4.11 9.33 4.27 9.44Q4.64 9.55 5.17 9.65Q6.08 9.81 7.36 9.81Q8.75 9.81 9.81 9.55Q10.13 9.49 10.4 9.39L10.56 9.33Q10.77 9.23 11.01 9.31Q11.25 9.39 11.39 9.63Q11.52 9.87 11.41 10.11Q11.31 10.35 11.09 10.45L10.83 10.56Q10.51 10.67 10.08 10.77Q8.85 11.04 7.36 11.04Q5.97 11.04 5.01 10.88Q4.27 10.77 3.79 10.56Q3.09 10.24 2.88 9.73Q2.67 9.23 2.8 8.83Q2.93 8.43 3.31 8.16Q3.47 8 3.73 7.89ZM10.51 3.84Q10.77 3.84 10.96 4.03Q11.15 4.21 11.15 4.48Q11.15 4.75 10.96 4.93Q10.77 5.12 10.51 5.12Q10.03 5.12 9.71 5.33Q9.39 5.55 9.39 5.81Q9.39 6.08 9.44 6.24L9.55 6.45Q9.87 6.88 9.95 7.36Q10.03 7.84 9.71 8.37L9.44 8.8Q9.28 9.01 9.04 9.04Q8.8 9.07 8.59 8.88Q8.37 8.69 8.35 8.45Q8.32 8.21 8.48 8L8.64 7.79Q8.69 7.63 8.67 7.49Q8.64 7.36 8.53 7.15L8.48 7.09Q8.32 6.83 8.24 6.56Q8.16 6.29 8.16 5.87Q8.16 4.85 8.96 4.32Q9.65 3.84 10.51 3.84ZM9.81 0.43Q10.03 0.48 10.19 0.69Q10.35 0.91 10.29 1.17Q10.03 2.19 9.44 2.83Q9.01 3.25 8.27 3.68L8.21 3.73Q7.57 4.05 7.36 4.27Q7.04 4.59 6.88 5.07Q6.72 5.81 6.99 6.61Q7.09 6.83 7.25 7.09L7.41 7.31Q7.47 7.52 7.44 7.73Q7.41 7.95 7.2 8.11Q6.99 8.27 6.75 8.21Q6.51 8.16 6.35 8L6.83 7.57L6.35 8L6.13 7.73Q5.97 7.41 5.81 7.04Q5.39 5.92 5.65 4.8Q5.87 3.95 6.45 3.36Q6.83 3.04 7.52 2.67L7.68 2.61Q8.27 2.24 8.53 1.97Q8.91 1.6 9.07 0.91Q9.12 0.64 9.33 0.51Q9.55 0.37 9.81 0.43Z"/>');
var FileTypeJavascript = /* @__PURE__ */ createStrokeIcon("file-type-javascript", "0 0 16 16", "currentColor", '<path d="M12 2.7733Q13.0133 2.7733 13.8133 3.1467Q14.4533 3.4667 14.9333 4.0533Q15.2533 4.4267 15.4667 4.9067L15.6267 5.3333L14.9867 5.4933L15.6267 5.3333Q15.68 5.6 15.5467 5.8133Q15.4133 6.0267 15.1467 6.1067Q14.88 6.1867 14.6667 6.0533Q14.4533 5.92 14.4 5.6533L14.2933 5.44Q14.1867 5.12 13.9733 4.8533Q13.28 4 12 4Q11.1467 4 10.6133 4.2667Q10.08 4.5333 9.84 4.8533Q9.6 5.1733 9.6 5.4933Q9.6 5.9733 9.7867 6.2667Q9.9733 6.56 10.2667 6.7467Q10.56 6.9333 11.0933 7.0933Q11.4133 7.2 12.16 7.4133H12.2133Q12.96 7.5733 13.3333 7.7333Q13.9733 7.9467 14.4 8.2133Q14.9867 8.5867 15.3067 9.1467Q15.6267 9.7067 15.6267 10.5067Q15.6267 11.6267 14.6133 12.4267Q13.6 13.2267 12 13.2267Q10.9867 13.2267 10.1867 12.8533Q9.5467 12.5333 9.0667 11.9467Q8.7467 11.5733 8.5333 11.0933L8.3733 10.6667L9.0133 10.5067L8.3733 10.6667Q8.32 10.4 8.4533 10.1867Q8.5867 9.9733 8.8533 9.8933Q9.12 9.8133 9.3333 9.9467Q9.5467 10.08 9.6 10.3467L9.7067 10.56Q9.8133 10.88 10.0267 11.1467Q10.72 12 12 12Q12.8533 12 13.3867 11.7333Q13.92 11.4667 14.16 11.1467Q14.4 10.8267 14.4 10.5067Q14.4 10.0267 14.2133 9.7333Q14.0267 9.44 13.7333 9.2533Q13.44 9.0667 12.9067 8.9067Q12.5867 8.8 11.84 8.5867H11.7867Q11.04 8.4267 10.6667 8.2667Q10.0267 8.0533 9.6 7.7867Q9.0133 7.4133 8.6933 6.8533Q8.3733 6.2933 8.3733 5.4933Q8.3733 4.3733 9.3867 3.5733Q10.4 2.7733 12 2.7733ZM6.0267 2.88Q6.24 2.88 6.4267 3.0667Q6.6133 3.2533 6.6133 3.52V10.08Q6.6133 10.9333 6.1867 11.6533Q5.76 12.3733 5.0667 12.8Q4.3733 13.2267 3.52 13.2267Q2.6667 13.2267 1.9467 12.8Q1.2267 12.3733 0.8 11.6533Q0.3733 10.9333 0.3733 10.08V9.4933Q0.3733 9.2267 0.56 9.04Q0.7467 8.8533 1.0133 8.8533Q1.28 8.8533 1.44 9.04Q1.6 9.2267 1.6 9.4933V10.08Q1.6 10.88 2.16 11.44Q2.72 12 3.4933 12Q4.2667 12 4.8267 11.44Q5.3867 10.88 5.3867 10.08V3.52Q5.3867 3.2533 5.5733 3.0667Q5.76 2.88 6.0267 2.88Z"/>');
var FileTypeJulia = /* @__PURE__ */ createStrokeIcon("file-type-julia", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <circle cx="3.75" cy="11.63" r="2.76"/> <circle cx="12.25" cy="11.63" r="2.76"/> <circle cx="8" cy="4.11" r="2.76"/> </g>');
var FileTypeJupyter = /* @__PURE__ */ createStrokeIcon("file-type-jupyter", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.13 5.77A6.3 6.3 0 0 1 13.87 5.77A10.62 10.62 0 0 0 2.13 5.77Z"/> <path d="M2.13 10.23A6.3 6.3 0 0 0 13.87 10.23A10.62 10.62 0 0 1 2.13 10.23Z"/> <circle cx="2" cy="14.51" r="1" fill="currentColor" stroke="none"/> <circle cx="1.49" cy="2" r="1.01" fill="currentColor" stroke="none"/> <circle cx="14.51" cy="1.49" r="1.01" fill="currentColor" stroke="none"/> </g>');
var FileTypeKarma = /* @__PURE__ */ createStrokeIcon("file-type-karma", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.24 1.6L4.24 14.63"/> <path d="M11.27 1.62L4.53 10.19"/> <path d="M6.95 7.83L12.29 14.63"/> </g>');
var FileTypeKotlin = /* @__PURE__ */ createStrokeIcon("file-type-kotlin", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.37 1.76H13.49A0.61 0.61 0 0 1 13.91 2.81L8.5 8L13.91 13.19A0.61 0.61 0 0 1 13.49 14.24H2.37A0.61 0.61 0 0 1 1.76 13.63V2.37A0.61 0.61 0 0 1 2.37 1.76Z"/> </g>');
var FileTypeLatex = /* @__PURE__ */ createStrokeIcon("file-type-latex", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M3.01 4L3.01 9.53"/> <path d="M0.75 4L5.23 4"/> <path d="M5.98 6.51L5.98 12"/> <path d="M5.98 6.51L9.49 6.51"/> <path d="M5.98 9.27L8.48 9.27"/> <path d="M5.98 12L9.49 12"/> <path d="M11.22 3.95L15.27 9.53"/> <path d="M15.27 3.95L11.22 9.53"/> </g>');
var FileTypeLiquid = /* @__PURE__ */ createStrokeIcon("file-type-liquid", "0 0 16 16", "currentColor", '<path d="M7.1467 0.2133Q7.7867 0.2133 8.24 0.48Q8.6933 0.7467 8.96 1.2267Q9.1733 1.6 9.2267 2.08L10.56 1.7067Q10.72 1.6533 10.88 1.76L13.12 2.88Q13.3867 2.9867 13.3867 3.3067L15.04 14.1333Q15.0933 14.3467 14.96 14.56Q14.8267 14.7733 14.6133 14.8267L10.7733 15.7867Q10.6667 15.84 10.5067 15.7867L1.44 14.24Q1.2267 14.1867 1.0667 14Q0.9067 13.8133 0.96 13.5467L2.1867 4.5867Q2.2933 4.2667 2.6133 4.16L4.1067 3.68L4.16 3.4667Q4.3733 2.8267 4.64 2.2933Q5.0133 1.44 5.5467 0.96Q6.2933 0.2667 7.1467 0.2133ZM3.36 5.2267 2.24 13.12 9.9733 14.4533V3.1467ZM11.2533 14.4 13.7067 13.76 12.2133 3.7867 11.2533 3.3067ZM6.1867 5.4933Q7.04 5.2267 7.9467 5.6Q8.16 5.7067 8.2667 5.9467Q8.3733 6.1867 8.2667 6.4267Q8.16 6.6667 7.92 6.7733Q7.68 6.88 7.4667 6.7733Q6.9867 6.56 6.56 6.6667Q6.1333 6.7733 5.9733 7.1467Q5.8133 7.52 6 7.8133Q6.1867 8.1067 6.8267 8.64V8.6933Q7.5733 9.3333 7.7867 9.76Q8 10.1867 8 10.64Q8 11.0933 7.7067 11.6Q7.4133 12.1067 6.88 12.32Q6.3467 12.5333 5.84 12.48Q5.3333 12.4267 4.88 12.16Q4.4267 11.8933 4.16 11.4667Q4.0533 11.2 4.1333 10.96Q4.2133 10.72 4.4533 10.6133Q4.6933 10.5067 4.9333 10.56Q5.1733 10.6133 5.28 10.88Q5.3333 10.9867 5.52 11.0933Q5.7067 11.2 5.9733 11.2Q6.4533 11.2533 6.6667 10.9333Q6.7733 10.72 6.7733 10.5867Q6.7733 10.4533 6.72 10.3467Q6.56 10.1333 6.0267 9.6L5.92 9.5467Q5.2267 8.9067 4.96 8.5333Q4.4267 7.68 4.8 6.72Q4.96 6.24 5.3333 5.92Q5.7067 5.6 6.1867 5.4933ZM7.2533 1.4933Q6.4 1.5467 5.76 2.8267L5.6 3.2533L8.0533 2.4533Q8 2.08 7.8933 1.8133Q7.68 1.44 7.2533 1.4933Z"/>');
var FileTypeMaven = /* @__PURE__ */ createStrokeIcon("file-type-maven", "0 0 16 16", "currentColor", '<path d="M9.3333 0.48Q10.3467 0 11.3067 0.48Q12.2133 0.9067 12.32 1.92Q12.4267 2.6133 12.1067 3.52Q11.9467 4.0533 11.6267 4.8533L11.5733 5.0133Q12.16 5.12 12.48 5.28Q13.28 5.5467 13.6533 6.08Q14.1867 6.7733 13.8133 7.7867Q13.5467 8.5867 12.64 9.0667Q12 9.3867 10.9867 9.6L10.56 9.7067Q11.04 9.92 11.3067 10.1867Q11.5733 10.4533 11.68 10.8Q11.7867 11.1467 11.6267 11.5733Q11.4133 12.2133 10.56 12.5867Q9.9733 12.9067 9.0667 13.0667Q7.6267 13.3333 6.4 13.0667Q6.1867 14.1333 6.0267 15.2533Q5.9733 15.4667 5.7867 15.6267Q5.6 15.7867 5.3333 15.76Q5.0667 15.7333 4.9067 15.52Q4.7467 15.3067 4.8 15.04Q4.96 13.8667 5.2267 12.6933Q3.7867 12.0533 2.88 10.9867Q2.3467 10.2933 2.1333 9.6Q1.92 8.8 2.24 8.16L2.3467 8Q2.6133 7.5733 3.2533 7.4667Q3.6267 7.4667 4.2133 7.52L4.3733 7.5733L3.84 6.72Q3.36 5.8667 3.2 5.2267Q2.9333 4.2667 3.2533 3.5733Q3.4667 3.1467 3.8133 2.9333Q4.16 2.72 4.5867 2.6667Q5.1733 2.6667 5.92 3.04L6.8267 3.52L7.04 3.0933Q7.4667 2.2933 7.9467 1.7067Q8.64 0.8533 9.3333 0.48ZM10.7733 1.6Q10.3467 1.3867 9.8933 1.6Q9.44 1.8133 8.9067 2.5067Q8.5333 2.9867 8.1067 3.7333L7.6267 4.5867Q7.4667 4.8533 7.1467 4.8533Q6.9867 4.9067 6.8 4.8533Q6.6133 4.8 6.3467 4.64L5.3867 4.16Q4.9067 3.9467 4.64 3.9467Q4.5333 3.9467 4.48 3.9733Q4.4267 4 4.3733 4.16Q4.2667 4.3733 4.4 4.88Q4.5333 5.3867 4.9067 6.08L5.6 7.2533Q5.76 7.52 5.84 7.7067Q5.92 7.8933 5.92 8.0533Q5.9733 8.32 5.7867 8.5867Q5.6 8.8533 5.2267 8.9067Q5.0133 8.9067 4.8 8.9067L4 8.8Q3.5733 8.6933 3.36 8.7467Q3.2533 8.96 3.36 9.3333Q3.4667 9.7067 3.84 10.1333Q4.48 10.9333 5.4933 11.4133Q6.5067 7.2533 8.2667 4.5867Q8.4267 4.3733 8.6667 4.3467Q8.9067 4.32 9.12 4.4533Q9.3333 4.5867 9.3867 4.8267Q9.44 5.0667 9.3333 5.28Q7.6267 7.7867 6.6667 11.84Q7.68 12.0533 8.8533 11.84Q9.5467 11.7333 9.9733 11.52Q10.4 11.3067 10.4533 11.0933H10.4Q10.24 10.9333 9.76 10.72L8.9067 10.3467Q8.64 10.24 8.48 10.1333Q8.32 10.0267 8.2667 9.8667Q8.1067 9.6 8.1867 9.3067Q8.2667 9.0133 8.5333 8.9067Q8.64 8.8 8.8267 8.7467Q9.0133 8.6933 9.3333 8.64L10.72 8.3733Q11.5733 8.2133 12.0533 7.9467Q12.5333 7.68 12.6667 7.3333Q12.8 6.9867 12.64 6.8Q12.48 6.6133 12.0533 6.4533Q11.7867 6.3467 11.3067 6.24L11.0933 6.1867Q10.7733 6.08 10.64 6.0267Q10.5067 5.9733 10.3467 5.8667Q10.1867 5.6533 10.1333 5.44V5.3333L10.1867 5.0133L10.4533 4.3733Q10.7733 3.6267 10.9333 3.1467Q11.1467 2.4533 11.0933 2.08Q11.04 1.7067 10.7733 1.6Z"/>');
var FileTypeMustache = /* @__PURE__ */ createStrokeIcon("file-type-mustache", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M0.97 10.75L0.97 9.76A1.74 1.74 0 0 1 2.71 8.02L5.33 8.02Q7.05 7.97 8 5.37"/> <path d="M15.03 10.75L15.03 9.76A1.74 1.74 0 0 0 13.29 8.02L10.67 8.02Q8.95 7.97 8 5.37"/> </g>');
var FileTypeNpm = /* @__PURE__ */ createStrokeIcon("file-type-npm", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M7.49 14.51L1.49 14.51L1.49 1.49L14.51 1.49L14.51 14.51L11.01 14.51"/> <path d="M7.49 14.53L7.49 4.99L11.01 4.99L11.01 14.53"/> </g>');
var FileTypeNunjucks = /* @__PURE__ */ createStrokeIcon("file-type-nunjucks", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.49 1.47L1.49 14.55"/> <path d="M7.01 1.47L7.01 14.55"/> <path d="M1.6 1.63L6.91 14.39"/> <path d="M14.57 4.51L14.57 13.29A1.22 1.22 0 0 1 13.35 14.51L11.2 14.51A1.22 1.22 0 0 1 9.98 13.29L9.98 10.47"/> </g>');
var FileTypeOcaml = /* @__PURE__ */ createStrokeIcon("file-type-ocaml", "0 0 16 16", "currentColor", '<path d="M12.7467 1.3867Q13.8133 1.3867 14.5867 2.16Q15.36 2.9333 15.36 4V13.9733Q15.36 14.24 15.1733 14.4267Q14.9867 14.6133 14.7733 14.6133H1.2267Q1.0133 14.6133 0.8267 14.4267Q0.64 14.24 0.64 13.9733V4Q0.64 2.9333 1.4133 2.16Q2.1867 1.3867 3.2533 1.3867ZM3.2533 2.6133Q2.6667 2.6133 2.2667 3.0133Q1.8667 3.4133 1.8667 4V5.8133L2.08 5.5467Q2.5067 5.0133 3.04 5.0133H3.2Q3.5733 5.0667 3.8933 5.4933Q4 5.7067 4.2133 6.08L4.2667 6.24L4.32 6.1867Q4.48 5.76 4.64 5.5467Q4.96 5.0667 5.5467 5.0667Q5.92 5.0667 6.2933 5.3867Q6.5067 5.6 6.6933 5.92Q6.88 6.24 7.2 6.9867L7.3067 7.2Q7.68 8 7.92 8.32Q8.16 8.64 8.32 8.64Q8.9067 8.64 9.0933 8.4267Q9.28 8.2133 9.28 7.7867L9.3333 6.88Q9.3333 6.5067 9.4133 6.2933Q9.4933 6.08 9.7067 5.9733L9.8667 5.8667L9.9733 5.8133H10.5067Q11.4133 5.8133 12 6.08Q12.2133 6.1867 12.32 6.4267Q12.4267 6.6667 12.32 6.9067Q12.2133 7.1467 11.9733 7.2533Q11.7333 7.36 11.44 7.2267Q11.1467 7.0933 10.56 7.04V7.2Q10.56 7.84 10.5067 8.2133Q10.3467 9.2267 9.68 9.76Q9.0133 10.2933 7.84 10.3467Q7.6267 10.5067 7.36 10.6667L7.1467 10.72Q7.52 11.2 7.8933 11.8933Q8.2133 12.48 8.5333 13.1733L8.64 13.3867H14.1333V4Q14.1333 3.4133 13.7333 3.0133Q13.3333 2.6133 12.7467 2.6133ZM5.8133 11.0933Q5.76 11.2 5.7067 11.3067Q5.44 11.68 5.1733 12.4267L4.8 13.3867H7.2533L6.8267 12.5333Q6.4 11.7867 6.08 11.36ZM1.8667 13.3867H3.52V13.2267Q3.7333 12.5867 4 12Q4.16 11.52 4.3733 11.1467Q3.4133 11.0933 2.4533 10.8267L1.8667 10.6667ZM2.9867 6.4Q2.88 6.56 2.6667 6.88V6.9333Q2.4 7.4133 2.2133 7.6267Q2.0267 7.84 1.8667 7.9467V9.3333Q2.24 9.4933 2.7733 9.6533Q3.7333 9.8667 4.64 9.8667Q5.1733 9.8667 5.6533 9.8133H5.76Q6.4533 9.7067 6.8267 9.4933L6.9867 9.3867L7.0933 9.28L6.9333 9.0667Q6.56 8.64 6.1867 7.7333L6.0267 7.4133Q5.76 6.7733 5.6 6.56L5.5467 6.4533L5.44 6.6667Q5.28 7.04 5.1733 7.2533Q4.8533 7.7333 4.32 7.7333Q3.7867 7.7333 3.4667 7.2533Q3.3067 7.0933 3.0933 6.6667ZM6.9333 9.4933Q6.9333 9.4933 6.9333 9.4933L6.9867 9.44Z"/>');
var FileTypeOdata = /* @__PURE__ */ createStrokeIcon("file-type-odata", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.36 1.49L13.64 1.49A0.87 0.87 0 0 1 14.51 2.36L14.51 13.64A0.87 0.87 0 0 1 13.64 14.51L2.36 14.51A0.87 0.87 0 0 1 1.49 13.64L1.49 2.36A0.87 0.87 0 0 1 2.36 1.49Z"/> <path d="M9.23 10.51L11.52 10.51"/> <path d="M4.64 7.49L6.88 7.49"/> <path d="M9.23 7.49L11.52 7.49"/> <path d="M4.48 4.51L6.77 4.51"/> <path d="M9.23 4.51L11.52 4.51"/> <circle cx="5.73" cy="10.75" r="1.27" fill="currentColor" stroke="none"/> </g>');
var FileTypePdf = /* @__PURE__ */ createStrokeIcon("file-type-pdf", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M0.99 5.01L0.99 11.01"/> <path d="M0.99 5.01L2.79 5.01A1.74 1.74 0 0 1 2.79 8.49L0.99 8.49"/> <path d="M6.46 5.01L6.46 10.99"/> <path d="M6.46 5.01L7.63 5.01Q10.51 5.01 10.51 8Q10.51 10.99 7.63 10.99L6.46 10.99"/> <path d="M12.51 5.01L12.51 11.01"/> <path d="M12.51 5.01L15.25 5.01"/> <path d="M12.51 8L14.77 8"/> </g>');
var FileTypePerl = /* @__PURE__ */ createStrokeIcon("file-type-perl", "0 0 16 16", "currentColor", '<path d="M11.6267 0.8Q11.8933 0.8 12.1067 0.9067L12.2667 1.0667Q12.4267 1.1733 12.5067 1.36Q12.5867 1.5467 12.6133 1.7867Q12.64 2.0267 12.5867 2.4533L12.5333 2.9333Q13.3333 3.7867 14.08 5.28Q14.3467 5.8667 14.9333 7.1467L15.36 8.16Q15.4667 8.3733 15.36 8.6133Q15.2533 8.8533 15.04 8.96Q14.8267 9.0667 14.56 8.9867Q14.2933 8.9067 14.1867 8.64L13.76 7.5733Q13.2267 6.4 12.96 5.8133Q12.2133 4.32 11.4667 3.6267Q11.2 3.36 11.3067 3.04L11.36 2.1333L11.0933 2.24L10.4 2.6133Q10.4 2.6133 10.4 2.6133L10.3467 2.6667Q10.1333 2.88 9.8133 2.7733Q9.6533 2.72 9.28 2.72Q8.8 2.6667 8.4267 2.72Q8.16 2.7733 7.7333 2.9333L7.6267 2.9867Q7.1467 3.1467 6.8267 3.2533Q6.2933 3.36 5.76 3.36H4.96Q4.0533 3.36 3.3333 3.76Q2.6133 4.16 2.24 4.7467Q1.9733 5.2267 2.0267 5.5467V5.6H2.08Q2.3467 5.6533 2.5067 5.8933Q2.6667 6.1333 2.6133 6.4Q3.0933 6.5067 4.1067 6.0267Q4.32 5.92 4.5867 6.0267L4.8533 6.1333Q5.1733 6.2933 5.4933 6.4Q6.56 6.7733 7.68 6.7733Q8.2133 6.7733 8.48 6.8267Q8.96 6.9333 9.2533 7.2267Q9.5467 7.52 9.7067 8Q9.8667 8.32 9.9733 8.8L10.0267 9.1733Q10.4 11.6267 11.3067 13.3867Q11.5733 13.9733 11.8933 14.3467L12.1067 14.6133Q12.2667 14.8267 12.2667 15.0667Q12.2667 15.3067 12.08 15.4933Q11.8933 15.68 11.6267 15.68Q11.36 15.68 11.2 15.4667L11.6267 15.04L11.1467 15.4667L10.88 15.0933Q10.5067 14.6133 10.1867 13.9733Q9.2267 12 8.8 9.3867Q8.6933 8.7467 8.5867 8.48Q8.48 8.2133 8.3733 8.1067Q8.2667 8 7.68 8Q6.3467 8 5.0667 7.5733Q4.6933 7.4667 4.32 7.3067V7.2533Q3.04 7.7867 2.2933 7.6267Q1.7067 7.52 1.4933 7.04Q1.3867 6.8267 1.3333 6.6667Q1.2267 6.56 1.12 6.4533Q0.8 6.1333 0.8 5.6533Q0.6933 4.96 1.1733 4.1067L1.3333 3.8933Q1.92 3.0933 2.88 2.6133Q3.84 2.1333 4.96 2.1333H5.76Q6.1867 2.1333 6.56 2.0267Q6.7733 1.9733 7.2 1.8133L7.3067 1.76Q7.7867 1.5467 8.16 1.4933Q8.7467 1.3867 9.3867 1.44L9.8133 1.4933L9.9733 1.44Q10.24 1.28 10.6133 1.12Q10.9867 0.96 11.2267 0.88Q11.4667 0.8 11.6267 0.8ZM8.5867 3.6267Q8.9067 3.6267 9.12 3.8667Q9.3333 4.1067 9.3333 4.4Q9.3333 4.6933 9.12 4.9067Q8.9067 5.12 8.5867 5.12Q8.2667 5.12 8.0533 4.9067Q7.84 4.6933 7.84 4.4Q7.84 4.1067 8.0533 3.8667Q8.2667 3.6267 8.5867 3.6267Z"/>');
var FileTypePlatformio = /* @__PURE__ */ createStrokeIcon("file-type-platformio", "0 0 16 16", "currentColor", '<path d="M11.0933 0.3733Q11.36 0.4267 11.52 0.64Q11.68 0.8533 11.6267 1.12L11.2 3.4667Q12.5867 4 13.44 4.9067Q14.6667 6.24 14.6667 8.2667Q14.6667 9.7067 13.76 11.2Q13.0667 12.4267 11.84 13.6Q10.8267 14.56 9.7067 15.2Q9.2267 15.52 8.7733 15.7067Q8.32 15.8933 8 15.8933Q7.68 15.8933 7.2267 15.7067Q6.7733 15.52 6.24 15.2533Q5.1733 14.56 4.16 13.6Q2.9333 12.48 2.24 11.2Q1.3867 9.7067 1.3333 8.2667Q1.3333 7.4133 1.6 6.6133L1.76 6.1867Q1.8133 5.9733 1.9733 5.76Q2.24 5.3333 2.6133 4.9067Q3.4133 4.0533 4.8 3.52L4.3733 1.12Q4.32 0.8533 4.48 0.64Q4.64 0.4267 4.9067 0.3733Q5.1733 0.32 5.3867 0.48Q5.6 0.64 5.6 0.9067L5.9733 3.1467Q7.04 2.9333 8 2.9333H8.6933Q9.28 2.9867 9.8667 3.0933L10.0267 3.1467L10.4 0.9067Q10.4 0.64 10.6133 0.48Q10.8267 0.32 11.0933 0.3733ZM8 4.16Q7.04 4.16 5.9733 4.4267L5.5467 4.5867Q4.96 4.7467 4.5333 5.0133Q4.8533 5.12 5.1733 5.28Q6.1333 5.8133 6.72 6.8267Q7.36 8 7.36 9.3867V11.2533Q7.36 11.52 7.1733 11.7067Q6.9867 11.8933 6.7733 11.8933Q4.96 11.8933 3.52 10.9333Q4.1067 11.84 5.0133 12.6933Q5.92 13.5467 6.9333 14.1333Q7.3067 14.4 7.6267 14.56L8 14.6667L8.32 14.56Q8.6933 14.4 9.0667 14.1333Q10.08 13.5467 10.9867 12.6933Q11.8933 11.84 12.48 10.9333Q11.04 11.8933 9.2267 11.8933Q9.0133 11.8933 8.8267 11.7067Q8.64 11.52 8.64 11.2533V9.3867Q8.64 8 9.28 6.8267Q9.8667 5.8133 10.8267 5.28Q11.2 5.12 11.52 5.0133Q11.04 4.7467 10.5067 4.5333L10.0267 4.4267Q9.3333 4.2667 8.5867 4.16ZM4.5333 6.4Q3.9467 6.08 3.4667 6.1333Q3.2 6.24 3.04 6.48Q2.88 6.72 2.7733 6.9867Q2.6133 7.5733 2.8267 8.1867Q3.04 8.8 3.4933 9.3067Q3.9467 9.8133 4.64 10.1333Q5.3333 10.4533 6.1333 10.56V9.3867Q6.1333 8.32 5.6533 7.4667Q5.2267 6.72 4.5333 6.4ZM12.48 6.1333Q12 6.08 11.3867 6.4Q10.7733 6.72 10.3467 7.4667Q9.8667 8.32 9.8667 9.3867V10.56Q10.6667 10.4533 11.3333 10.1333Q12 9.8133 12.5333 9.2533Q13.0667 8.6933 13.2267 8.0267Q13.3867 7.36 13.12 6.6667Q12.9067 6.24 12.48 6.1333Z"/>');
var FileTypePowershell = /* @__PURE__ */ createStrokeIcon("file-type-powershell", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M3.57 2.24L14.3 2.24A1 1 0 0 1 15.28 3.43L13.41 12.95A1 1 0 0 1 12.43 13.76L1.7 13.76A1 1 0 0 1 0.72 12.57L2.59 3.05A1 1 0 0 1 3.57 2.24Z"/> <path d="M5.6 5.49L7.42 7.91L4.5 10.52"/> <path d="M8.75 10.51H10.99"/> </g>');
var FileTypePrettier = /* @__PURE__ */ createStrokeIcon("file-type-prettier", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.77 15.01L5.49 15.01"/> <path d="M2.77 12.19L5.49 12.19"/> <path d="M2.77 9.41L11.25 9.41"/> <path d="M2.77 6.59L5.49 6.59"/> <path d="M10.51 6.59L13.23 6.59"/> <path d="M2.77 3.81L5.49 3.81"/> <path d="M10.51 3.81L13.23 3.81"/> <path d="M2.77 1.01L11.25 1.01"/> </g>');
var FileTypePrisma = /* @__PURE__ */ createStrokeIcon("file-type-prisma", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 0.85L13.69 12.41L5.63 15.24L2.19 10.13Z"/> <path d="M7.61 3.16L5.76 13.76"/> </g>');
var FileTypeProlog = /* @__PURE__ */ createStrokeIcon("file-type-prolog", "0 0 16 16", "currentColor", '<path d="M5.0133 12.64Q5.44 12.64 5.8133 12.8Q6.1867 12.96 6.5067 13.2533Q6.8267 13.5467 6.9867 13.9467Q7.1467 14.3467 7.1467 14.7733Q7.1467 14.9867 6.96 15.1733Q6.7733 15.36 6.5067 15.36Q6.24 15.36 6.0533 15.1733Q5.8667 14.9867 5.8667 14.7733Q5.8667 14.56 5.8133 14.4Q5.76 14.24 5.6267 14.1333Q5.4933 14.0267 5.3333 13.9467Q5.1733 13.8667 4.9867 13.8667Q4.8 13.8667 4.64 13.9467Q4.48 14.0267 4.3733 14.1333Q4.2667 14.24 4.1867 14.4Q4.1067 14.56 4.1067 14.7733Q4.1067 14.9867 3.92 15.1733Q3.7333 15.36 3.4933 15.36Q3.2533 15.36 3.0667 15.1733Q2.88 14.9867 2.88 14.7733Q2.88 14.3467 3.04 13.9467Q3.2 13.5467 3.4933 13.2533Q3.7867 12.96 4.1867 12.8Q4.5867 12.64 5.0133 12.64ZM10.9867 12.64Q11.4133 12.64 11.8133 12.8Q12.2133 12.96 12.5067 13.2533Q12.8 13.5467 12.96 13.9467Q13.12 14.3467 13.12 14.7733Q13.12 14.9867 12.9333 15.1733Q12.7467 15.36 12.5067 15.36Q12.2667 15.36 12.08 15.1733Q11.8933 14.9867 11.8933 14.7733Q11.8933 14.56 11.8133 14.4Q11.7333 14.24 11.6267 14.1333Q11.52 14.0267 11.36 13.9467Q11.2 13.8667 11.0133 13.8667Q10.8267 13.8667 10.6667 13.9467Q10.5067 14.0267 10.3733 14.1333Q10.24 14.24 10.1867 14.4Q10.1333 14.56 10.1333 14.7733Q10.1333 14.9867 9.9467 15.1733Q9.76 15.36 9.4933 15.36Q9.2267 15.36 9.04 15.1733Q8.8533 14.9867 8.8533 14.7733Q8.8533 14.3467 9.0133 13.9467Q9.1733 13.5467 9.4933 13.2533Q9.8133 12.96 10.1867 12.8Q10.56 12.64 10.9867 12.64ZM8 0.3733Q10.0267 0.3733 11.7867 1.3867L12.2667 1.6533L12.4267 1.3867Q12.96 0.6933 13.8133 0.48Q14.08 0.3733 14.2933 0.5067Q14.5067 0.64 14.5867 0.9067Q14.6667 1.1733 14.5333 1.3867Q14.4 1.6 14.1333 1.6533Q13.7067 1.8133 13.3867 2.1867Q13.28 2.2933 13.2267 2.4533Q14.0267 3.2 14.6133 4.2133Q15.6267 5.9733 15.6267 8Q15.6267 10.0267 14.6133 11.7867Q14.4533 12.0533 14.2133 12.1067Q13.9733 12.16 13.76 12.0267Q13.5467 11.8933 13.4667 11.6533Q13.3867 11.4133 13.5467 11.2Q14.24 9.92 14.3467 8.48Q13.8133 9.1733 13.0133 9.6Q12.2133 10.0267 11.2533 10.0267Q10.8267 10.0267 10.4533 9.92L8.4267 12.32Q8.2133 12.5333 7.92 12.5333Q7.6267 12.5333 7.4667 12.2667L5.5467 9.92Q5.1733 10.0267 4.7467 10.0267Q3.7867 10.0267 2.9867 9.6Q2.1867 9.1733 1.6533 8.48Q1.76 9.92 2.4533 11.2Q2.6133 11.4133 2.5333 11.6533Q2.4533 11.8933 2.24 12.0267Q2.0267 12.16 1.7867 12.1067Q1.5467 12.0533 1.3867 11.7867Q0.3733 10.0267 0.3733 8Q0.3733 5.9733 1.3867 4.2133Q1.9733 3.2 2.7733 2.4533Q2.72 2.2933 2.6133 2.1867Q2.2933 1.8133 1.8667 1.6533Q1.6 1.6 1.4667 1.3867Q1.3333 1.1733 1.4133 0.9067Q1.4933 0.64 1.7067 0.5067Q1.92 0.3733 2.1867 0.48Q3.04 0.6933 3.5733 1.3867L3.7333 1.6533L4.2133 1.3867Q5.9733 0.3733 8 0.3733ZM8 8.2667Q7.52 9.0133 6.7733 9.44L7.9467 10.9333L9.2267 9.44Q8.48 9.0133 8 8.2667ZM4.7467 3.52Q3.68 3.52 2.9067 4.2933Q2.1333 5.0667 2.1333 6.16Q2.1333 7.2533 2.9067 8.0267Q3.68 8.8 4.7467 8.8Q5.8133 8.8 6.5867 8.0267Q7.36 7.2533 7.36 6.16Q7.36 5.0667 6.5867 4.2933Q5.8133 3.52 4.7467 3.52ZM11.2533 3.52Q10.1867 3.52 9.4133 4.2933Q8.64 5.0667 8.64 6.16Q8.64 7.2533 9.4133 8.0267Q10.1867 8.8 11.2533 8.8Q12.32 8.8 13.0933 8.0267Q13.8667 7.2533 13.8667 6.16Q13.8667 5.0667 13.0933 4.2933Q12.32 3.52 11.2533 3.52ZM5.4933 5.3867Q5.92 5.3867 6.2133 5.68Q6.5067 5.9733 6.5067 6.4Q6.5067 6.8267 6.2133 7.12Q5.92 7.4133 5.4933 7.4133Q5.0667 7.4133 4.7733 7.12Q4.48 6.8267 4.48 6.4Q4.48 5.9733 4.7733 5.68Q5.0667 5.3867 5.4933 5.3867ZM12 5.3867Q12.4267 5.3867 12.72 5.68Q13.0133 5.9733 13.0133 6.4Q13.0133 6.8267 12.72 7.12Q12.4267 7.4133 12 7.4133Q11.5733 7.4133 11.28 7.12Q10.9867 6.8267 10.9867 6.4Q10.9867 5.9733 11.28 5.68Q11.5733 5.3867 12 5.3867ZM8 1.6Q6.5067 1.6 5.1733 2.2933Q6.0267 2.4 6.7733 2.8533Q7.52 3.3067 8 4.0533Q8.48 3.3067 9.2267 2.8533Q9.9733 2.4 10.8267 2.2933Q9.4933 1.6 8 1.6Z"/>');
var FileTypePuppet = /* @__PURE__ */ createStrokeIcon("file-type-puppet", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8.58 13.04L12.5 15.26L14.78 11.34L10.86 9.11Z"/> <path d="M1.22 8.76L5.14 11L7.43 7.14L3.51 4.84Z"/> <path d="M12.45 3.06L12.98 9.6"/> <path d="M5.8 5.6L12.05 2.59"/> <path d="M13.35 0.69L12.5 2.47"/> </g>');
var FileTypePython = /* @__PURE__ */ createStrokeIcon("file-type-python", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 4.61H4.5V2.59A1.47 1.47 0 0 1 5.97 1.12H10.03A1.47 1.47 0 0 1 11.5 2.59V6.11A2 2 0 0 1 9.5 8.11H6.5A2 2 0 0 0 4.5 10.11V13.63A1.47 1.47 0 0 0 5.97 15.1H10.03A1.47 1.47 0 0 0 11.5 13.63V11.6H8"/> <path d="M4.5 4.61H3.49A2.5 2.5 0 0 0 0.99 7.11V9.1A2.5 2.5 0 0 0 3.49 11.6H4.5"/> <path d="M11.5 11.6H12.51A2.5 2.5 0 0 0 15.01 9.1V7.11A2.5 2.5 0 0 0 12.51 4.61H11.5"/> </g>');
var FileTypeReason = /* @__PURE__ */ createStrokeIcon("file-type-reason", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M0.99 3.2L0.99 12.75"/> <path d="M0.99 3.25L4.79 3.25A2.53 2.53 0 0 1 4.79 8.31L0.99 8.31"/> <path d="M5.63 8.56L7.39 12.68"/> <path d="M10 3.2L10 12.75"/> <path d="M10 3.25L15.25 3.25"/> <path d="M10 8L14.72 8"/> <path d="M10 12.75L15.25 12.75"/> </g>');
var FileTypeRescript = /* @__PURE__ */ createStrokeIcon("file-type-rescript", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.62 1.53L13.38 1.53A1.09 1.09 0 0 1 14.47 2.62L14.47 13.38A1.09 1.09 0 0 1 13.38 14.47L2.62 14.47A1.09 1.09 0 0 1 1.53 13.38L1.53 2.62A1.09 1.09 0 0 1 2.62 1.53Z"/> <path d="M6 4.99L6 11.01"/> <circle cx="10" cy="6.24" r="1.52" fill="currentColor" stroke="none"/> </g>');
var FileTypeRollup = /* @__PURE__ */ createStrokeIcon("file-type-rollup", "0 0 16 16", "currentColor", '<path d="M9.0133 0.48Q9.8133 0.48 10.6133 0.6933Q11.5733 0.96 12.2667 1.4933Q13.12 2.1333 13.6 3.0933Q14.1333 4.2133 14.1333 5.6Q14.1333 7.1467 12.9067 8.5867Q12.32 9.28 11.5733 9.8133L14.08 14.8267Q14.24 15.1467 14.0533 15.44Q13.8667 15.7333 13.4933 15.7333H2.9867Q2.72 15.7333 2.56 15.5467Q2.4 15.36 2.4 15.0933V1.12Q2.4 0.8533 2.56 0.6667Q2.72 0.48 2.9867 0.48ZM10.5067 2.72Q9.7067 2.72 8.5067 3.84Q7.3067 4.96 6.1867 6.7733Q5.0667 8.5867 4.3467 10.3467Q3.6267 12.1067 3.6267 13.12V14.5067H12.48L10.1867 9.8667Q10.08 9.6533 10.16 9.44Q10.24 9.2267 10.4533 9.0667Q11.3067 8.5333 11.9467 7.7867Q12.8533 6.72 12.8533 5.68Q12.8533 4.64 12.5867 3.8933Q12.2667 3.2533 11.84 2.9867Q11.4133 2.72 10.5067 2.72ZM3.6267 8.8533Q4.2667 7.4667 5.12 6.1333Q6.3467 4.16 7.6267 2.9333Q8.5333 2.1333 9.3333 1.76H3.6267Z"/>');
var FileTypeRust = /* @__PURE__ */ createStrokeIcon("file-type-rust", "0 0 16 16", "currentColor", '<path d="M8 0.3733Q10.08 0.3733 11.84 1.3867Q13.6 2.4 14.6133 4.16Q15.6267 5.92 15.6267 8Q15.6267 10.08 14.6133 11.84Q13.6 13.6 11.84 14.6133Q10.08 15.6267 8 15.6267Q5.92 15.6267 4.16 14.6133Q2.4 13.6 1.3867 11.84Q0.3733 10.08 0.3733 8Q0.3733 5.92 1.3867 4.16Q2.4 2.4 4.16 1.3867Q5.92 0.3733 8 0.3733ZM5.6 10.88H6.9867Q7.2533 10.88 7.44 11.0667Q7.6267 11.2533 7.6267 11.4933Q7.6267 11.7333 7.44 11.92Q7.2533 12.1067 6.9867 12.1067H3.1467Q4.0533 13.1733 5.3067 13.7867Q6.56 14.4 8 14.4Q9.44 14.4 10.6933 13.7867Q11.9467 13.1733 12.8533 12.1067H12.48Q11.6267 12.1067 10.9333 11.6Q10.24 11.0933 10.0267 10.32Q9.8133 9.5467 9.2 9.0933Q8.5867 8.64 7.84 8.64H5.6ZM8 1.6Q6.56 1.6 5.3067 2.2133Q4.0533 2.8267 3.1467 3.8933H9.2267Q10.24 3.8933 10.9333 4.5867Q11.6267 5.28 11.6267 6.24Q11.6267 6.9333 11.2533 7.52Q10.88 8.1067 10.2933 8.3733Q10.9333 9.0133 11.2 9.92Q11.3067 10.3467 11.6533 10.6133Q12 10.88 12.48 10.88H13.7067Q14.4 9.5467 14.4 8Q14.4 6.2933 13.52 4.8267Q12.64 3.36 11.1733 2.48Q9.7067 1.6 8 1.6ZM2.2933 5.12Q1.6 6.4533 1.6 8Q1.6 9.5467 2.2933 10.88H4.3733V5.12ZM5.6 7.36H9.2267Q9.7067 7.36 10.0533 7.04Q10.4 6.72 10.4 6.24Q10.4 5.76 10.0533 5.44Q9.7067 5.12 9.2267 5.12H5.6Z"/>');
var FileTypeSass = /* @__PURE__ */ createStrokeIcon("file-type-sass", "0 0 16 16", "currentColor", '<path d="M11.3067 0.48Q12.2667 0.5333 13.0133 0.8533Q13.76 1.1733 14.08 1.5733Q14.4 1.9733 14.5067 2.4533Q14.72 3.04 14.56 3.6267Q14.2933 5.1733 12.3733 6.6133Q10.6133 7.8933 8.5867 7.6267Q8 7.5733 7.4133 7.36L6.9333 7.1467Q6.72 6.9867 6.64 6.7467Q6.56 6.5067 6.6933 6.2933Q6.8267 6.08 7.0933 6Q7.36 5.92 7.5733 6.08L7.84 6.1867Q8.2667 6.3467 8.7467 6.4Q10.24 6.56 11.6267 5.6Q13.1733 4.48 13.3333 3.4133Q13.44 2.8267 13.12 2.3467Q12.96 2.1867 12.5867 2.0267Q12 1.76 11.2533 1.76Q10.3467 1.7067 9.28 1.9733Q8.1067 2.3467 6.8267 3.1467Q3.8933 4.96 3.7333 6.4533Q3.5733 7.52 5.0667 8.7467Q5.92 9.44 6.4 10.08L6.88 9.92Q8 9.6 8.9067 9.76Q10.0267 9.9733 10.6667 10.9333Q11.1467 11.68 10.9333 12.7467Q10.8267 13.12 10.6667 13.4667Q10.5067 13.8133 10.32 13.9733Q10.1333 14.1333 9.8667 14.1333Q9.6 14.1333 9.4133 13.9467Q9.2267 13.76 9.2533 13.4933Q9.28 13.2267 9.44 13.0667Q9.44 13.0667 9.44 13.0667L9.5467 12.9067Q9.6533 12.6933 9.7067 12.48Q9.8133 11.9467 9.6 11.5733Q8.96 10.6133 7.2 11.1467L7.04 11.2Q7.2 11.4667 7.2533 11.7867Q7.4667 13.12 6.4533 14.4533Q5.5467 15.5733 4.3733 15.6267Q3.8933 15.68 3.4667 15.4933Q3.04 15.3067 2.7733 15.04Q2.1867 14.4 2.4 13.5733Q2.6133 12.7467 3.52 11.84Q4.16 11.2 5.2267 10.6133Q4.8533 10.1867 4.2667 9.76Q2.24 8.0533 2.4533 6.2933Q2.72 4.2133 6.1333 2.08Q7.5733 1.1733 8.96 0.8Q10.1867 0.4267 11.3067 0.48ZM5.92 11.68Q4.96 12.16 4.4267 12.7467Q3.7867 13.3867 3.6267 13.8133Q3.5733 14.0267 3.68 14.1867Q3.8933 14.4 4.32 14.4Q4.9067 14.3467 5.4933 13.6533Q6.1333 12.8 6.0267 12Q5.9733 11.8933 5.92 11.68Z"/>');
var FileTypeSbt = /* @__PURE__ */ createStrokeIcon("file-type-sbt", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M6.56 0.95L3.07 13.93"/> <path d="M5.04 6.68L9.84 5.43L13.4 8.93L12.09 13.8L7.22 15.11L3.73 11.55"/> </g>');
var FileTypeScala = /* @__PURE__ */ createStrokeIcon("file-type-scala", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4 2.53L7.33 2.11A34.6 34.6 0 0 0 12.5 1.05V13.54A34.6 34.6 0 0 1 7.33 14.6L4 15.02Z"/> <path d="M4 6.54L7.33 6.12A34.6 34.6 0 0 0 12.5 5.06"/> <path d="M4 11.02L7.33 10.6A34.6 34.6 0 0 0 12.5 9.54"/> </g>');
var FileTypeSlim = /* @__PURE__ */ createStrokeIcon("file-type-slim", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.3 4.75L2.66 4.75A0.64 0.64 0 0 0 2.02 5.39L2.02 14.09A0.64 0.64 0 0 0 2.66 14.73L13.34 14.73A0.64 0.64 0 0 0 13.98 14.09L13.98 5.39A0.64 0.64 0 0 0 13.34 4.75L11.7 4.75"/> <path d="M8 4.48L8 6.28"/> <circle cx="8" cy="4.77" r="3.74"/> </g>');
var FileTypeStylus = /* @__PURE__ */ createStrokeIcon("file-type-stylus", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.37 13.94L1.44 14.32A0.65 0.65 0 0 0 2.13 14.85A1.52 1.52 0 0 0 3.15 14.35A15.3 15.3 0 0 0 6.27 9.11A4.72 4.72 0 0 0 6.47 6.77A0.47 0.47 0 0 0 5.9 6.39A1.03 1.03 0 0 0 5.33 6.74"/> <path d="M14.63 2.06L14.56 1.68A0.65 0.65 0 0 0 13.87 1.15A1.52 1.52 0 0 0 12.85 1.65A15.3 15.3 0 0 0 9.73 6.89A4.72 4.72 0 0 0 9.53 9.23A0.47 0.47 0 0 0 10.1 9.61A1.03 1.03 0 0 0 10.67 9.26"/> </g>');
var FileTypeSublime = /* @__PURE__ */ createStrokeIcon("file-type-sublime", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M13.49 0.64L2.48 4.53"/> <path d="M2.48 4.53L2.48 8.13"/> <path d="M2.48 8.13L6.93 9.73L2.48 11.33"/> <path d="M2.48 11.33L2.48 15.31"/> <path d="M2.48 15.31L13.49 11.63"/> <path d="M13.49 0.64L13.49 4.8"/> <path d="M13.49 4.8L7.39 6.24L13.49 7.81"/> <path d="M13.49 7.81L13.49 11.63"/> <path d="M6.48 9.47L12.88 11.31"/> </g>');
var FileTypeSvelte = /* @__PURE__ */ createStrokeIcon("file-type-svelte", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M12.5 4.15A3.02 3.02 0 0 0 7.87 1.86L4.33 4.11A2.65 2.65 0 0 0 7.06 8.65L8.94 7.59A2.65 2.65 0 0 1 11.67 12.13L8.13 14.38A3.02 3.02 0 0 1 3.5 12.09"/> </g>');
var FileTypeSwift = /* @__PURE__ */ createStrokeIcon("file-type-swift", "0 0 16 16", "currentColor", '<path d="M8.9067 1.0133Q9.0133 0.8533 9.2267 0.7733Q9.44 0.6933 9.6 0.7467Q11.1467 1.2267 12.32 2.2667Q13.4933 3.3067 14.1867 4.7467Q14.88 6.1867 14.88 7.84Q14.88 9.0667 14.4533 10.2933Q14.9867 10.88 15.2533 11.6Q15.52 12.32 15.52 13.1733Q15.52 13.8133 15.3067 14.4533Q15.2533 14.6667 15.12 14.7733Q14.9867 14.88 14.8 14.9067Q14.6133 14.9333 14.4533 14.8267Q14.2933 14.72 14.1867 14.56Q13.92 14.08 13.4133 13.7867Q12.9067 13.4933 12.3733 13.4933H12.2133Q11.2 14.3467 10 14.8Q8.8 15.2533 7.4667 15.2533Q5.8133 15.2533 4.3733 14.5867Q2.9333 13.92 1.8933 12.7467Q0.8533 11.5733 0.4267 10.08Q0.32 9.8667 0.4 9.68Q0.48 9.4933 0.6667 9.36Q0.8533 9.2267 1.0667 9.2533Q1.28 9.28 1.3867 9.44Q2.1333 10.08 3.04 10.4267Q3.9467 10.7733 4.96 10.7733H5.28Q6.24 10.72 7.2 10.2933L7.2533 10.24L6.72 9.8133Q5.28 8.5333 4 7.2Q2.72 5.8667 1.8133 4.6933L1.12 3.7867Q0.96 3.5733 1.0133 3.3333Q1.0667 3.0933 1.28 2.9333Q1.4933 2.7733 1.7333 2.8267Q1.9733 2.88 2.1333 3.0933L2.7733 3.8933Q3.68 5.0133 4.9067 6.32Q6.1333 7.6267 7.5733 8.9067L8.7467 9.8667Q8.96 10.08 8.96 10.4Q8.96 10.72 8.6933 10.88Q8.2133 11.2 7.84 11.36L7.7867 11.4133Q6.4533 12 4.96 12Q3.7333 12 2.56 11.5733Q3.4133 12.6933 4.6933 13.3333Q5.9733 13.9733 7.4667 13.9733H7.7333Q8.8 13.92 9.7867 13.52Q10.7733 13.12 11.52 12.4267Q11.68 12.32 11.8933 12.2933Q12.1067 12.2667 12.3733 12.2667Q13.3867 12.2667 14.2933 12.8533Q14.1333 11.68 13.28 10.88Q13.1733 10.7733 13.12 10.56Q13.0667 10.3467 13.12 10.1867Q13.6 9.0667 13.6 7.84Q13.6 6.3467 12.9333 5.0667Q12.2667 3.7867 11.1467 2.9333Q11.6267 4.1067 11.6267 5.3867Q11.6267 6.3467 11.36 7.2533Q11.2533 7.68 10.9867 8.2133Q10.88 8.4267 10.6133 8.5333Q10.3467 8.64 10.1333 8.5333L8.96 7.8933Q7.5733 7.04 6.2933 6.0267Q5.0133 5.0133 3.8933 3.84L2.9867 2.88Q2.8267 2.6667 2.8533 2.4Q2.88 2.1333 3.0933 1.9733Q3.3067 1.8133 3.5467 1.84Q3.7867 1.8667 4 2.08L4.8 2.9867Q5.8667 4.0533 7.0933 5.04Q8.32 6.0267 9.6 6.8267L10.08 7.0933Q10.3467 6.24 10.3467 5.3867Q10.3467 4.3733 10 3.44Q9.6533 2.5067 8.96 1.76Q8.8533 1.6 8.8267 1.3867Q8.8 1.1733 8.9067 1.0133Z"/>');
var FileTypeTerraform = /* @__PURE__ */ createStrokeIcon("file-type-terraform", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.84 0.78L5.95 3.13L5.95 8.04L1.84 5.6Z"/> <path d="M5.95 3.18L10.05 5.53L10.05 10.44L5.95 8Z"/> <path d="M5.95 7.96L10.05 10.4L10.05 15.22L5.95 12.87Z"/> <path d="M10.05 5.53L14.16 3.18L14.16 8L10.05 10.44Z"/> </g>');
var FileTypeTypescript = /* @__PURE__ */ createStrokeIcon("file-type-typescript", "0 0 16 16", "currentColor", '<path d="M12 2.7733Q13.0133 2.7733 13.8133 3.1467Q14.4533 3.4667 14.9333 4.0533Q15.2533 4.4267 15.4667 4.9067L15.6267 5.3333L14.9867 5.4933L15.6267 5.3333Q15.68 5.6 15.5467 5.8133Q15.4133 6.0267 15.1467 6.1067Q14.88 6.1867 14.6667 6.0533Q14.4533 5.92 14.4 5.6533L14.2933 5.44Q14.1867 5.12 13.9733 4.8533Q13.28 4 12 4Q11.1467 4 10.6133 4.2667Q10.08 4.5333 9.84 4.8533Q9.6 5.1733 9.6 5.4933Q9.6 5.9733 9.7867 6.2667Q9.9733 6.56 10.2667 6.7467Q10.56 6.9333 11.0933 7.0933Q11.4133 7.2 12.16 7.4133H12.2133Q12.96 7.5733 13.3333 7.7333Q13.9733 7.9467 14.4 8.2133Q14.9867 8.5867 15.3067 9.1467Q15.6267 9.7067 15.6267 10.5067Q15.6267 11.6267 14.6133 12.4267Q13.6 13.2267 12 13.2267Q10.9867 13.2267 10.1867 12.8533Q9.5467 12.5333 9.0667 11.9467Q8.7467 11.5733 8.5333 11.0933L8.3733 10.6667L9.0133 10.5067L8.3733 10.6667Q8.32 10.4 8.4533 10.1867Q8.5867 9.9733 8.8533 9.8933Q9.12 9.8133 9.3333 9.9467Q9.5467 10.08 9.6 10.3467L9.7067 10.56Q9.8133 10.88 10.0267 11.1467Q10.72 12 12 12Q12.8533 12 13.3867 11.7333Q13.92 11.4667 14.16 11.1467Q14.4 10.8267 14.4 10.5067Q14.4 10.0267 14.2133 9.7333Q14.0267 9.44 13.7333 9.2533Q13.44 9.0667 12.9067 8.9067Q12.5867 8.8 11.84 8.5867H11.7867Q11.04 8.4267 10.6667 8.2667Q10.0267 8.0533 9.6 7.7867Q9.0133 7.4133 8.6933 6.8533Q8.3733 6.2933 8.3733 5.4933Q8.3733 4.3733 9.3867 3.5733Q10.4 2.7733 12 2.7733ZM7.52 2.88Q7.7333 2.88 7.92 3.0667Q8.1067 3.2533 8.1067 3.4933Q8.1067 3.7333 7.92 3.92Q7.7333 4.1067 7.52 4.1067H4.8533V12.48Q4.8533 12.7467 4.6933 12.9333Q4.5333 13.12 4.2667 13.12Q4 13.12 3.8133 12.9333Q3.6267 12.7467 3.6267 12.48V4.1067H1.0133Q0.7467 4.1067 0.56 3.92Q0.3733 3.7333 0.3733 3.4933Q0.3733 3.2533 0.56 3.0667Q0.7467 2.88 1.0133 2.88Z"/>');
var FileTypeVala = /* @__PURE__ */ createStrokeIcon("file-type-vala", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M7.49 0.99Q5.07 1.33 3.2 2.67Q2.08 4.27 2.08 6.03Q2.13 7.47 3.04 8"/> <path d="M7.49 0.99L7.49 14.99"/> <path d="M13.49 0.99L7.49 14.99"/> </g>');
var FileTypeVite = /* @__PURE__ */ createStrokeIcon("file-type-vite", "0 0 16 16", "currentColor", '<path d="M13.0133 1.0133Q13.3867 1.0133 13.5467 1.3333Q13.7067 1.6533 13.4933 1.9733L10.9867 5.4933H14.9867Q15.36 5.4933 15.5467 5.84Q15.7333 6.1867 15.52 6.4533L9.0133 15.4667Q8.9067 15.6267 8.6933 15.7067Q8.48 15.7867 8.2933 15.7067Q8.1067 15.6267 8 15.4667Q7.8933 15.3067 7.8933 15.0933V11.2533H3.52Q3.0933 11.2533 2.9333 10.9067Q2.7733 10.56 2.9867 10.24L5.5467 6.72H1.0133Q0.64 6.72 0.4533 6.4Q0.2667 6.08 0.48 5.76L3.4667 1.28Q3.68 1.0133 4 1.0133ZM2.1867 5.4933H5.76Q6.24 5.4933 6.5333 5.7867Q6.8267 6.08 6.88 6.5067Q6.9333 6.9333 6.6667 7.2533L4.7467 9.9733H8.2667Q8.5867 9.9733 8.8533 10.24Q9.12 10.5067 9.12 10.88V13.1733L13.76 6.72H10.72Q10.2933 6.72 9.9733 6.4267Q9.6533 6.1333 9.6 5.7333Q9.5467 5.3333 9.8133 4.96L11.7867 2.24H4.32Z"/>');
var FileTypeVsc = /* @__PURE__ */ createStrokeIcon("file-type-vsc", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M0.99 4.95L3.85 8L0.99 11.05"/> <path d="M10.69 1.35L4.46 7.47"/> <path d="M4.46 8.53L10.69 14.65"/> <path d="M11.05 2.13L11.05 13.87"/> <path d="M14.51 3.31L14.51 12.69"/> <path d="M11.46 1.23L14.07 2.73"/> <path d="M11.46 14.77L14.07 13.27"/> </g>');
var FileTypeVue = /* @__PURE__ */ createStrokeIcon("file-type-vue", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.43 1.78L8 14.06L14.57 1.78"/> <path d="M5.46 1.78L8 6.67L10.54 1.78"/> </g>');
var FileTypeWebAssembly = /* @__PURE__ */ createStrokeIcon("file-type-web-assembly", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M5.51 2.02A2.49 2.49 0 0 0 10.49 2.02L14.51 2.02L14.51 14.02L1.49 14.02L1.49 2.02Z"/> </g>');
var FileTypeWebpack = /* @__PURE__ */ createStrokeIcon("file-type-webpack", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 0.79L14.29 4.4L14.29 11.6L8 15.21L1.71 11.6L1.71 4.4Z"/> <path d="M8 4.33L11.29 6.16L11.29 9.84L8 11.67L4.71 9.84L4.71 6.16Z"/> <path d="M8 7.94L8 11.67"/> <path d="M8 7.94L4.71 6.27"/> <path d="M8 7.94L11.29 6.27"/> </g>');
var FileTypeWindows = /* @__PURE__ */ createStrokeIcon("file-type-windows", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.45 3L14.47 1.5L14.47 14.5L1.45 13Z"/> <path d="M1.45 8L14.47 8"/> <path d="M7.49 2.77L7.49 13.23"/> </g>');
var FileTypeYarn = /* @__PURE__ */ createStrokeIcon("file-type-yarn", "0 0 16 16", "currentColor", '<path d="M8.16 0.1067Q8.5867 0.16 8.6933 0.5867L9.0667 1.8133L9.92 1.4933Q10.1867 1.44 10.4267 1.5733Q10.6667 1.7067 10.72 2.0267Q10.8267 2.72 10.8267 3.52Q10.88 4.64 10.6667 5.44Q10.4533 6.72 9.4933 7.9467Q10.4533 8.9067 10.88 10.2933Q11.1467 11.36 10.88 12.5867L11.2533 12.3733Q12.2133 11.84 12.7467 11.6267Q13.6 11.2 14.2933 11.04Q14.56 10.9867 14.7733 11.1467Q14.9867 11.3067 15.04 11.5467Q15.0933 11.7867 14.96 12Q14.8267 12.2133 14.56 12.2667Q14.0267 12.4267 13.28 12.7467Q12.7467 12.96 11.84 13.4933L11.7867 13.5467Q10.88 14.0267 10.4533 14.24Q9.6533 14.6133 9.12 14.6933Q8.5867 14.7733 7.3333 14.9067Q6.08 15.04 5.28 15.04L5.1733 15.0933Q4.96 15.2 4.64 15.2533Q3.7333 15.52 2.7733 15.36Q2.3467 15.2533 2.1333 14.9867Q1.92 14.72 1.92 14.3467V14.24Q1.6533 14.0267 1.44 13.7067Q1.0667 13.12 0.9867 12.4533Q0.9067 11.7867 1.3867 11.04Q1.6 10.6667 1.92 10.3467Q1.8667 9.0133 2.1867 8.1067Q2.4 7.36 3.2 6.6667L3.68 6.2933Q3.36 5.8667 3.2 5.4933Q2.9333 4.96 3.0933 4.2133Q3.2 3.7333 3.4133 3.36L3.4667 3.2533Q3.5733 3.0933 3.7333 3.04Q3.8933 2.9867 4.1067 3.04H4.48L4.5867 2.9333Q4.9067 2.56 5.2 2.3467Q5.4933 2.1333 6.08 2.0267L6.5067 1.92L7.6267 0.32Q7.84 0.0533 8.16 0.1067ZM7.4133 2.88Q7.2533 3.0933 6.9867 3.1467L6.3467 3.2533Q5.9733 3.3067 5.8667 3.3867Q5.76 3.4667 5.5467 3.68L5.3867 3.9467Q5.1733 4.1067 5.0133 4.1867Q4.8533 4.2667 4.5867 4.2667L4.3733 4.32L4.32 4.48Q4.2667 4.8 4.32 4.96Q4.5867 5.5467 5.0667 6.0267Q5.28 6.24 5.2533 6.5333Q5.2267 6.8267 4.96 6.9867Q4.4267 7.3067 4.0533 7.6267Q3.52 8.1067 3.36 8.5333Q3.0933 9.2267 3.1467 10.4533L3.2 10.6133Q3.2 10.88 2.9333 11.12Q2.6667 11.36 2.4267 11.7067Q2.1867 12.0533 2.24 12.2667Q2.24 12.6933 2.4533 13.0133Q2.56 13.12 2.5867 13.1467Q2.6133 13.1733 2.6133 13.1733Q2.8267 13.1733 2.96 13.3067Q3.0933 13.44 3.1467 13.6533Q3.2 13.8667 3.2 14.1333Q3.7867 14.24 4.32 14.08L4.6933 13.92L4.9067 13.8133H5.0667Q5.8133 13.76 7.0933 13.6533Q8.3733 13.5467 8.8533 13.4933L9.2267 13.3867Q9.5467 12.8 9.6533 12.2133Q9.8667 11.36 9.6533 10.6133Q9.44 9.8667 8.96 9.1733Q8.5867 8.7467 8.32 8.56Q8.0533 8.3733 8.0267 8.08Q8 7.7867 8.2133 7.5733Q8.5333 7.2 8.8533 6.6667Q9.3333 5.92 9.44 5.2267Q9.6533 4.2667 9.5467 2.9333L8.8533 3.2Q8.5867 3.3067 8.3467 3.1733Q8.1067 3.04 8.0533 2.7733L7.84 2.1867Z"/>');
var FileTypeZig = /* @__PURE__ */ createStrokeIcon("file-type-zig", "0 0 16 16", "currentColor", '<path d="M13.4933 0.3733Q13.5467 0.3733 13.5467 0.3733L13.8667 0.48L14.1333 0.9067L14.08 1.2267L5.5467 12.16Q6.4533 11.8933 7.4133 11.8933H9.9733Q10.24 11.8933 10.4267 12.08Q10.6133 12.2667 10.6133 12.5067Q10.6133 12.7467 10.4267 12.9333Q10.24 13.12 9.9733 13.12H7.4133Q6.2933 13.12 5.2533 13.6Q4.2133 14.08 3.4133 14.88L2.9333 15.4133L2.8267 15.52L2.5067 15.6267L2.1333 15.52L1.8667 15.0933L1.92 14.7733L10.4533 3.84Q9.5467 4.1067 8.5867 4.1067H5.9733Q5.76 4.1067 5.5733 3.92Q5.3867 3.7333 5.3867 3.4933Q5.3867 3.2533 5.5733 3.0667Q5.76 2.88 5.9733 2.88H8.5867Q9.7067 2.88 10.7467 2.4Q11.7867 1.92 12.5867 1.12L13.0667 0.5333L13.1733 0.48ZM2.9867 2.88Q3.2533 2.88 3.44 3.0667Q3.6267 3.2533 3.6267 3.4933Q3.6267 3.7333 3.44 3.92Q3.2533 4.1067 2.9867 4.1067H1.6V12.48Q1.6 12.7467 1.44 12.9333Q1.28 13.12 1.0133 13.12Q0.7467 13.12 0.56 12.9333Q0.3733 12.7467 0.3733 12.48V3.52Q0.3733 3.2533 0.56 3.0667Q0.7467 2.88 1.0133 2.88ZM14.9867 2.88Q15.2533 2.88 15.44 3.0667Q15.6267 3.2533 15.6267 3.52V12.48Q15.6267 12.7467 15.44 12.9333Q15.2533 13.12 14.9867 13.12H13.0133Q12.7467 13.12 12.56 12.9333Q12.3733 12.7467 12.3733 12.5067Q12.3733 12.2667 12.56 12.08Q12.7467 11.8933 13.0133 11.8933H14.4V3.52Q14.4 3.2533 14.56 3.0667Q14.72 2.88 14.9867 2.88Z"/>');
var File = /* @__PURE__ */ createStrokeIcon("file", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M3.1 5.91L7.43 1.57A2 2 0 0 1 8.85 0.99H12.49A1 1 0 0 1 13.49 1.99V14.01A1 1 0 0 1 12.49 15.01H3.51A1 1 0 0 1 2.51 14.01V7.32A2 2 0 0 1 3.1 5.91Z"/> <path d="M9 0.99A1 1 0 0 0 8 1.99V5.51A1 1 0 0 1 7 6.51H3.51A1 1 0 0 0 2.51 7.51"/> </g>');
var Files = /* @__PURE__ */ createStrokeIcon("files", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.59 7.4L5.4 4.59A2 2 0 0 1 6.82 4L10.02 4A1 1 0 0 1 11.02 5L11.02 14.01A1 1 0 0 1 10.02 15.01L3 15.01A1 1 0 0 1 2 14.01L2 8.82A2 2 0 0 1 2.59 7.4Z"/> <path d="M7 4A1 1 0 0 0 6 5V7.5A1 1 0 0 1 5 8.5H3A1 1 0 0 0 2 9.5"/> <path d="M7.52 0.99L13 0.99A1 1 0 0 1 14 1.99L14 12"/> </g>');
var FilmReel = /* @__PURE__ */ createStrokeIcon("film-reel", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 15.01L15.29 15.01"/> <circle cx="8" cy="8" r="7.01"/> <circle cx="8" cy="5.01" r="1.04" fill="currentColor" stroke="none"/> <circle cx="5.01" cy="8" r="1.04" fill="currentColor" stroke="none"/> <circle cx="10.99" cy="8" r="1.04" fill="currentColor" stroke="none"/> <circle cx="8" cy="10.99" r="1.04" fill="currentColor" stroke="none"/> </g>');
var FilmStrip = /* @__PURE__ */ createStrokeIcon("film-strip", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.81 1.44L14.19 1.44A0.37 0.37 0 0 1 14.56 1.81L14.56 14.19A0.37 0.37 0 0 1 14.19 14.56L1.81 14.56A0.37 0.37 0 0 1 1.44 14.19L1.44 1.81A0.37 0.37 0 0 1 1.81 1.44Z"/> <path d="M4.75 1.44L4.75 14.56"/> <path d="M11.25 1.44L11.25 14.56"/> <path d="M1.44 5.84L4.75 5.84"/> <path d="M1.44 10.16L4.75 10.16"/> <path d="M11.25 5.84L14.56 5.84"/> <path d="M11.25 10.16L14.56 10.16"/> <path d="M4.75 8L11.25 8"/> </g>');
var FilterSimple = /* @__PURE__ */ createStrokeIcon("filter-simple", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.45 3.01L14.55 3.01"/> <path d="M3.94 8L12.06 8"/> <path d="M6.99 12.99L9.01 12.99"/> </g>');
var Filter = /* @__PURE__ */ createStrokeIcon("filter", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.53 1.49L14.47 1.49L14.47 3.52L9.49 9.05L9.49 14.51L6.51 14.51L6.51 9.05L1.53 3.52Z"/> </g>');
var FlagHill = /* @__PURE__ */ createStrokeIcon("flag-hill", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 1.49L12.51 1.49L12.51 4.51L8 4.51Z"/> <path d="M8 8.11L9.03 8.11A1.09 1.09 0 0 1 9.9 8.54L14.45 14.49L1.55 14.49L6.1 8.54A1.09 1.09 0 0 1 6.97 8.11Z"/> <path d="M8 1.49L8 8.11"/> </g>');
var Flag = /* @__PURE__ */ createStrokeIcon("flag", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.51 14.99V1.47A0.48 0.48 0 0 1 2.99 0.99H13.43A0.49 0.49 0 0 1 13.8 1.8L10.78 5.2A0.43 0.43 0 0 0 10.78 5.78L13.8 9.19A0.49 0.49 0 0 1 13.43 10H2.51"/> </g>');
var Flame = /* @__PURE__ */ createStrokeIcon("flame", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 0.99L10.53 6.53L11.47 4L12.72 6.43Q13.52 8 13.52 9.76A5.52 5.52 0 0 1 9.45 15.09Q9.97 13.44 9.97 12.61Q9.97 11.23 9.17 10.08L8 8.51L6.83 10.08Q6.03 11.23 6.03 12.61Q6.03 13.44 6.55 15.09A5.52 5.52 0 0 1 2.48 9.76Q2.48 8 3.28 6.43L4.53 4L5.47 6.53Z"/> </g>');
var FloppyDisc = /* @__PURE__ */ createStrokeIcon("floppy-disc", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M5.03 1.49L14.09 1.49A0.42 0.42 0 0 1 14.51 1.91L14.51 14.09A0.42 0.42 0 0 1 14.09 14.51L1.91 14.51A0.42 0.42 0 0 1 1.49 14.09L1.49 5.03Z"/> <path d="M4.49 14.51L4.49 8.99L11.51 8.99L11.51 14.51"/> </g>');
var FoldDashed = /* @__PURE__ */ createStrokeIcon("fold-dashed", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.97 1.51L8 4.46L11.03 1.51"/> <path d="M4.97 14.49L8 11.54L11.03 14.49"/> <path d="M1.49 8L3.05 8"/> <path d="M5.31 8L6.87 8"/> <path d="M9.13 8L10.69 8"/> <path d="M12.95 8L14.51 8"/> </g>');
var FolderArrowRightUp = /* @__PURE__ */ createStrokeIcon("folder-arrow-right-up", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M7.03 13.46L1.81 13.46A0.76 0.76 0 0 1 1.05 12.7L1.05 3.27A0.76 0.76 0 0 1 1.81 2.51L6.99 2.51L8.11 4.75L14.23 4.75A0.76 0.76 0 0 1 14.99 5.51L14.99 6.01"/> <path d="M10.99 9.49L15.05 9.49L15.05 13.51"/> <path d="M15.05 9.49L10 14.53"/> </g>');
var FolderCheck = /* @__PURE__ */ createStrokeIcon("folder-check", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M6.55 13.46L1.81 13.46A0.76 0.76 0 0 1 1.05 12.7L1.05 3.27A0.76 0.76 0 0 1 1.81 2.51L6.99 2.51L8.11 4.75L14.23 4.75A0.76 0.76 0 0 1 14.99 5.51L14.99 7.5"/> <path d="M9.45 12.51L11.55 14.47L15.01 11.01"/> </g>');
var FolderDashed = /* @__PURE__ */ createStrokeIcon("folder-dashed", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.01 12.23L1.01 12.7A0.76 0.76 0 0 0 1.77 13.46L3.52 13.46"/> <path d="M6.47 13.46L9.53 13.46"/> <path d="M12.48 13.46L14.23 13.46A0.76 0.76 0 0 0 14.99 12.7L14.99 10.73"/> <path d="M1.01 6.99L1.01 9.01"/> <path d="M12.59 4.75L14.23 4.75A0.76 0.76 0 0 1 14.99 5.51L14.99 7.5"/> <path d="M5.86 2.51L6.99 2.51L8.11 4.75L9.66 4.75"/> <path d="M2.94 2.51L1.77 2.51A0.76 0.76 0 0 0 1.01 3.27L1.01 3.77"/> </g>');
var FolderLibrary = /* @__PURE__ */ createStrokeIcon("folder-library", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M5.53 13.46L1.81 13.46A0.76 0.76 0 0 1 1.05 12.7L1.05 3.27A0.76 0.76 0 0 1 1.81 2.51L6.99 2.51L8.11 4.75L14.23 4.75A0.76 0.76 0 0 1 14.99 5.51L14.99 6.55"/> <path d="M8.99 9.47L8.99 15.03"/> <path d="M11.49 9.47L11.49 15.03"/> <path d="M13.49 9.7L15.03 15.08"/> </g>');
var FolderOpen = /* @__PURE__ */ createStrokeIcon("folder-open", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M0.95 12.92L0.95 3.04A0.53 0.53 0 0 1 1.48 2.51L5.71 2.51L6.53 4.34L12.43 4.34L12.43 7.09"/> <path d="M4.47 7.62L15.27 7.62L12.56 13.49L1.45 13.49Z"/> </g>');
var FolderPlus = /* @__PURE__ */ createStrokeIcon("folder-plus", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M7.52 13.46L1.75 13.46A0.7 0.7 0 0 1 1.05 12.76L1.05 3.21A0.7 0.7 0 0 1 1.75 2.51L6.99 2.51L8.11 4.75L14.29 4.75A0.7 0.7 0 0 1 14.99 5.45L14.99 7.5"/> <path d="M12.51 9.47L12.51 14.53"/> <path d="M9.98 12L15.03 12"/> </g>');
var Folder = /* @__PURE__ */ createStrokeIcon("folder", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.75 2.51L6.99 2.51L8.11 4.75L14.29 4.75A0.7 0.7 0 0 1 14.99 5.45L14.99 12.76A0.7 0.7 0 0 1 14.29 13.46L1.75 13.46A0.7 0.7 0 0 1 1.05 12.76L1.05 3.21A0.7 0.7 0 0 1 1.75 2.51Z"/> </g>');
var Folders = /* @__PURE__ */ createStrokeIcon("folders", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.36 5.55L5.72 5.55L6.39 7.25L11.63 7.25A0.37 0.37 0 0 1 12 7.63L12 13.12A0.37 0.37 0 0 1 11.63 13.49L1.36 13.49A0.37 0.37 0 0 1 0.99 13.12L0.99 5.92A0.37 0.37 0 0 1 1.36 5.55Z"/> <path d="M4 2.43L8.56 2.43L9.15 4.12L14.27 4.12A0.75 0.75 0 0 1 15.01 4.87L15.01 10.51"/> </g>');
var Fork = /* @__PURE__ */ createStrokeIcon("fork", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M0.95 4L4 4A3.51 3.51 0 0 1 7.51 7.51A3.46 3.46 0 0 0 10.97 11.01L14.11 11.01"/> <path d="M12.51 8.51L15.03 11.01L12.51 13.52"/> <path d="M9.43 4L15.05 4"/> </g>');
var GameControllerRetro = /* @__PURE__ */ createStrokeIcon("game-controller-retro", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.88 5.41L14.12 5.41A1.09 1.09 0 0 1 15.21 6.51L15.21 13.33A1.09 1.09 0 0 1 14.12 14.43L1.88 14.43A1.09 1.09 0 0 1 0.79 13.33L0.79 6.51A1.09 1.09 0 0 1 1.88 5.41Z"/> <path d="M8 5.68L8 2.51A1.28 1.28 0 0 1 9.28 1.23L14.51 1.23"/> <path d="M5.25 8.48L5.25 11.52"/> <path d="M3.73 10L6.77 10"/> <circle cx="9.71" cy="8.96" r="1.01" fill="currentColor" stroke="none"/> <circle cx="11.79" cy="11.04" r="1.01" fill="currentColor" stroke="none"/> </g>');
var GameController = /* @__PURE__ */ createStrokeIcon("game-controller", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M12.69 2.51Q14.29 2.67 14.72 4.27L15.35 11.63Q15.43 13.19 14.51 13.41L13.33 13.41Q12.68 13.41 11.33 11.32L10.49 10.29Q10.03 10 9.6 10L6.4 10Q5.97 10 5.51 10.29L4.67 11.32Q3.32 13.41 2.67 13.41L1.49 13.41Q0.57 13.19 0.65 11.63L1.28 4.27Q1.71 2.67 3.31 2.51Z"/> <path d="M5.01 4.75L5.01 7.73"/> <path d="M3.52 6.24L6.51 6.24"/> <circle cx="9.6" cy="5.36" r="1.01" fill="currentColor" stroke="none"/> <circle cx="11.79" cy="7.55" r="1.01" fill="currentColor" stroke="none"/> </g>');
var Gauge = /* @__PURE__ */ createStrokeIcon("gauge", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M3.11 13.95A6.98 6.98 0 1 1 12.89 13.95"/> <path d="M11.03 6.48L7.49 10.52"/> </g>');
var Gem = /* @__PURE__ */ createStrokeIcon("gem", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M3.48 1.99L12.52 1.99L15.03 5.99L8 14.99L0.97 5.99Z"/> </g>');
var Gift = /* @__PURE__ */ createStrokeIcon("gift", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.05 4.51L13.95 4.51A0.52 0.52 0 0 1 14.47 5.03L14.47 13.99A0.52 0.52 0 0 1 13.95 14.51L2.05 14.51A0.52 0.52 0 0 1 1.53 13.99L1.53 5.03A0.52 0.52 0 0 1 2.05 4.51Z"/> <path d="M8 4.51L8 14.51"/> <path d="M4.03 2.83A2.08 1.8 0 0 1 8.19 2.83A2.08 1.8 0 0 1 4.03 2.83Z"/> <path d="M7.81 2.83A2.08 1.8 0 0 1 11.97 2.83A2.08 1.8 0 0 1 7.81 2.83Z"/> </g>');
var GitBranch = /* @__PURE__ */ createStrokeIcon("git-branch", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4 1.83L4 10.99"/> <path d="M12 5.01L12 9.01A4 4 0 0 1 8 13.01L6.02 13.01"/> <circle cx="4" cy="13.01" r="2.02"/> <circle cx="12" cy="2.99" r="2.02"/> </g>');
var GitCommitHorizontal = /* @__PURE__ */ createStrokeIcon("git-commit-horizontal", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M0.95 8L5.33 8"/> <path d="M10.67 8L15.05 8"/> <circle cx="8" cy="8" r="2.27"/> </g>');
var GitCommit = /* @__PURE__ */ createStrokeIcon("git-commit", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 0.97L8 5.33"/> <path d="M8 10.67L8 15.03"/> <circle cx="8" cy="8" r="2.27"/> </g>');
var GitCompare = /* @__PURE__ */ createStrokeIcon("git-compare", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M7.96 2.99L10.99 2.99A1.99 1.99 0 0 1 12.98 4.99L13.01 10.99"/> <path d="M8.04 13.01L5.01 13.01A1.99 1.99 0 0 1 3.02 11.01L2.99 5.01"/> <circle cx="2.99" cy="2.99" r="2.02"/> <circle cx="13.01" cy="13.01" r="2.02"/> </g>');
var GitFetch = /* @__PURE__ */ createStrokeIcon("git-fetch", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M3.01 8.97L8 13.99L12.99 8.97"/> <path d="M8 1.99L8 3.79"/> <path d="M8 6.47L8 8.27"/> <path d="M8 10.99L8 12.79"/> </g>');
var GitFork = /* @__PURE__ */ createStrokeIcon("git-fork", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4 1.83L4 10.99"/> <path d="M12 5.01L12 6A2 2 0 0 1 10 8L6 8A2 2 0 0 0 4 10L4 10.99"/> <circle cx="4" cy="13.01" r="2.02"/> <circle cx="12" cy="2.99" r="2.02"/> </g>');
var GitMerge = /* @__PURE__ */ createStrokeIcon("git-merge", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.08 4.99L4.08 15.01"/> <path d="M4.08 7.53L4.08 8.07A4.91 4.91 0 0 0 8.99 13.01L10 13.01"/> <circle cx="4.08" cy="2.99" r="2"/> <circle cx="12" cy="13.01" r="2"/> </g>');
var GitPullRequestClosed = /* @__PURE__ */ createStrokeIcon("git-pull-request-closed", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4 5.01L4 14.65"/> <path d="M12 7.48L12 10.99"/> <path d="M10.1 1.09L13.9 4.89"/> <path d="M13.9 1.09L10.1 4.89"/> <circle cx="4" cy="2.99" r="2.02"/> <circle cx="12" cy="13.01" r="2.02"/> </g>');
var GitPullRequestCreate = /* @__PURE__ */ createStrokeIcon("git-pull-request-create", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4 5.01L4 14.65"/> <path d="M9.01 3.48A2.99 2.99 0 0 1 12 6.47L12 7.52"/> <path d="M12 10.53L12 14.97"/> <path d="M9.78 12.75L14.22 12.75"/> <circle cx="4" cy="2.99" r="2.02"/> </g>');
var GitPullRequestDone = /* @__PURE__ */ createStrokeIcon("git-pull-request-done", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4 5.01L4 14.65"/> <path d="M9.01 3.48A2.99 2.99 0 0 1 12 6.47L12 9.01"/> <path d="M9.96 12.99L11.47 14.51L14.57 11.41"/> <circle cx="4" cy="2.99" r="2.02"/> </g>');
var GitPullRequestDraft = /* @__PURE__ */ createStrokeIcon("git-pull-request-draft", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4 5.01L4 14.65"/> <path d="M12 1.49L12 2.55"/> <path d="M12 5.49L12 6.55"/> <path d="M12 9.45L12 10.51"/> <circle cx="4" cy="2.99" r="2.02"/> <circle cx="12" cy="13.01" r="2.02"/> </g>');
var GitPullRequest = /* @__PURE__ */ createStrokeIcon("git-pull-request", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4 5.01L4 14.65"/> <path d="M9.01 3.48A2.99 2.99 0 0 1 12 6.47L12 10.99"/> <circle cx="4" cy="2.99" r="2.02"/> <circle cx="12" cy="13.01" r="2.02"/> </g>');
var GitPull = /* @__PURE__ */ createStrokeIcon("git-pull", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.45 12.51L5.71 12.51"/> <path d="M10.29 12.51L14.55 12.51"/> <path d="M8 0.97L8 7.47"/> <path d="M4.53 3.98L8 7.49L11.47 3.98"/> <circle cx="8" cy="12.51" r="2.02"/> </g>');
var GitPush = /* @__PURE__ */ createStrokeIcon("git-push", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.45 12.51L5.71 12.51"/> <path d="M10.29 12.51L14.55 12.51"/> <path d="M8 7.52L8 1.33"/> <path d="M4.51 4.51L8 0.93L11.49 4.51"/> <circle cx="8" cy="12.51" r="2.02"/> </g>');
var Globe = /* @__PURE__ */ createStrokeIcon("globe", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M0.94 8L15.06 8"/> <path d="M5.01 8A2.99 6.95 0 0 1 10.99 8A2.99 6.95 0 0 1 5.01 8Z"/> <circle cx="8" cy="8" r="7.06"/> </g>');
var GraduationCap = /* @__PURE__ */ createStrokeIcon("graduation-cap", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 2.09L15.27 6L8 9.92L0.73 6Z"/> <path d="M3.95 8.11L3.95 11.75Q5.68 13.4 8 13.65Q10.32 13.4 12.05 11.75L12.05 8.11"/> <path d="M0.73 6L0.73 12.48"/> </g>');
var GraphLine = /* @__PURE__ */ createStrokeIcon("graph-line", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.53 1.45L1.53 14.51L14.57 14.51"/> <path d="M1.53 10.19L6.05 6.25L9.01 9.69L14.53 4.51"/> </g>');
var GraphScatter = /* @__PURE__ */ createStrokeIcon("graph-scatter", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.49 1.45L1.49 14.51L14.57 14.51"/> <circle cx="5.01" cy="10.99" r="1.03" fill="currentColor" stroke="none"/> <circle cx="8" cy="8.51" r="1.03" fill="currentColor" stroke="none"/> <circle cx="12" cy="7.49" r="1.03" fill="currentColor" stroke="none"/> <circle cx="6.99" cy="4.51" r="1.03" fill="currentColor" stroke="none"/> <circle cx="13.01" cy="2.99" r="1.03" fill="currentColor" stroke="none"/> </g>');
var Graph = /* @__PURE__ */ createStrokeIcon("graph", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M3.01 9.47L3.01 14.55"/> <path d="M8 1.45L8 14.55"/> <path d="M12.99 5.97L12.99 14.55"/> </g>');
var GridPlus = /* @__PURE__ */ createStrokeIcon("grid-plus", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.89 1.49L6.11 1.49A0.4 0.4 0 0 1 6.51 1.89L6.51 6.11A0.4 0.4 0 0 1 6.11 6.51L1.89 6.51A0.4 0.4 0 0 1 1.49 6.11L1.49 1.89A0.4 0.4 0 0 1 1.89 1.49Z"/> <path d="M9.89 1.49L14.11 1.49A0.4 0.4 0 0 1 14.51 1.89L14.51 6.11A0.4 0.4 0 0 1 14.11 6.51L9.89 6.51A0.4 0.4 0 0 1 9.49 6.11L9.49 1.89A0.4 0.4 0 0 1 9.89 1.49Z"/> <path d="M1.89 9.49L6.11 9.49A0.4 0.4 0 0 1 6.51 9.89L6.51 14.11A0.4 0.4 0 0 1 6.11 14.51L1.89 14.51A0.4 0.4 0 0 1 1.49 14.11L1.49 9.89A0.4 0.4 0 0 1 1.89 9.49Z"/> <path d="M12 9.45L12 14.55"/> <path d="M9.45 12L14.55 12"/> </g>');
var GridSparkle = /* @__PURE__ */ createStrokeIcon("grid-sparkle", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.89 1.49L6.11 1.49A0.4 0.4 0 0 1 6.51 1.89L6.51 6.11A0.4 0.4 0 0 1 6.11 6.51L1.89 6.51A0.4 0.4 0 0 1 1.49 6.11L1.49 1.89A0.4 0.4 0 0 1 1.89 1.49Z"/> <path d="M9.89 1.49L14.11 1.49A0.4 0.4 0 0 1 14.51 1.89L14.51 6.11A0.4 0.4 0 0 1 14.11 6.51L9.89 6.51A0.4 0.4 0 0 1 9.49 6.11L9.49 1.89A0.4 0.4 0 0 1 9.89 1.49Z"/> <path d="M1.89 9.49L6.11 9.49A0.4 0.4 0 0 1 6.51 9.89L6.51 14.11A0.4 0.4 0 0 1 6.11 14.51L1.89 14.51A0.4 0.4 0 0 1 1.49 14.11L1.49 9.89A0.4 0.4 0 0 1 1.89 9.49Z"/> <path d="M12.07 9.25L12.97 10.87A0.43 0.43 0 0 0 13.13 11.03L14.75 11.93A0.08 0.08 0 0 1 14.75 12.07L13.13 12.97A0.43 0.43 0 0 0 12.97 13.13L12.07 14.75A0.08 0.08 0 0 1 11.93 14.75L11.03 13.13A0.43 0.43 0 0 0 10.87 12.97L9.25 12.07A0.08 0.08 0 0 1 9.25 11.93L10.87 11.03A0.43 0.43 0 0 0 11.03 10.87L11.93 9.25A0.08 0.08 0 0 1 12.07 9.25Z"/> </g>');
var Grid = /* @__PURE__ */ createStrokeIcon("grid", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.89 1.49L6.11 1.49A0.4 0.4 0 0 1 6.51 1.89L6.51 6.11A0.4 0.4 0 0 1 6.11 6.51L1.89 6.51A0.4 0.4 0 0 1 1.49 6.11L1.49 1.89A0.4 0.4 0 0 1 1.89 1.49Z"/> <path d="M9.89 1.49L14.11 1.49A0.4 0.4 0 0 1 14.51 1.89L14.51 6.11A0.4 0.4 0 0 1 14.11 6.51L9.89 6.51A0.4 0.4 0 0 1 9.49 6.11L9.49 1.89A0.4 0.4 0 0 1 9.89 1.49Z"/> <path d="M1.89 9.49L6.11 9.49A0.4 0.4 0 0 1 6.51 9.89L6.51 14.11A0.4 0.4 0 0 1 6.11 14.51L1.89 14.51A0.4 0.4 0 0 1 1.49 14.11L1.49 9.89A0.4 0.4 0 0 1 1.89 9.49Z"/> <path d="M9.89 9.49L14.11 9.49A0.4 0.4 0 0 1 14.51 9.89L14.51 14.11A0.4 0.4 0 0 1 14.11 14.51L9.89 14.51A0.4 0.4 0 0 1 9.49 14.11L9.49 9.89A0.4 0.4 0 0 1 9.89 9.49Z"/> </g>');
var Gripper = /* @__PURE__ */ createStrokeIcon("gripper", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M5.55 3.53L6.5 3.53L6.5 4.47L5.55 4.47Z"/> <path d="M5.55 7.53L6.5 7.53L6.5 8.47L5.55 8.47Z"/> <path d="M5.55 11.53L6.5 11.53L6.5 12.47L5.55 12.47Z"/> <path d="M9.5 3.53L10.45 3.53L10.45 4.47L9.5 4.47Z"/> <path d="M9.5 7.53L10.45 7.53L10.45 8.47L9.5 8.47Z"/> <path d="M9.5 11.53L10.45 11.53L10.45 12.47L9.5 12.47Z"/> </g>');
var Hamburger = /* @__PURE__ */ createStrokeIcon("hamburger", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.49 7.09L1.49 6.51A5.01 5.01 0 0 1 6.51 1.49L9.49 1.49A5.01 5.01 0 0 1 14.51 6.51L14.51 7.09"/> <path d="M2.31 7.53L6.2 7.53L9.49 10.57L12.79 7.53L13.69 7.53A1.57 1.57 0 0 1 15.25 9.1A1.57 1.57 0 0 1 13.69 10.67L2.31 10.67A1.57 1.57 0 0 1 0.75 9.1A1.57 1.57 0 0 1 2.31 7.53Z"/> <path d="M1.49 10.75L1.49 13.85A0.64 0.64 0 0 0 2.13 14.49L13.87 14.49A0.64 0.64 0 0 0 14.51 13.85L14.51 10.75"/> </g>');
var Hammer = /* @__PURE__ */ createStrokeIcon("hammer", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M12.19 12.77L13.73 11.22A3.47 3.47 0 0 0 13.73 6.32L8.23 0.78L5.75 3.26L8.25 5.76L2 12A1.77 1.77 0 0 0 4.5 14.5L10.76 8.25L13.73 11.22"/> <path d="M6.5 7.5L9 10"/> </g>');
var Hash = /* @__PURE__ */ createStrokeIcon("hash", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M6.25 1.21L4.25 14.79"/> <path d="M11.75 1.21L9.75 14.79"/> <path d="M2.2 4.99L14.77 4.99"/> <path d="M1.23 11.01L13.8 11.01"/> </g>');
var Hat = /* @__PURE__ */ createStrokeIcon("hat", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M0.75 10.72V11.49A2 2 0 0 0 2.75 13.49H13.25A2 2 0 0 0 15.25 11.49V10.72"/> <path d="M3.01 13.49L4.88 3.17A0.44 0.44 0 0 1 5.55 2.88L8 4.49L10.45 2.88A0.44 0.44 0 0 1 11.12 3.17L12.99 13.49"/> <path d="M3.64 10H12.36"/> </g>');
var Headphones = /* @__PURE__ */ createStrokeIcon("headphones", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.37 8.95L2.37 7.2A5.63 5.63 0 0 1 13.63 7.2L13.63 8.95"/> <path d="M3.07 8.55L4.59 8.55A0.48 0.48 0 0 1 5.07 9.03L5.07 13.93A0.48 0.48 0 0 1 4.59 14.41L3.07 14.41A2 2 0 0 1 1.07 12.41L1.07 10.55A2 2 0 0 1 3.07 8.55Z"/> <path d="M11.41 8.55L12.93 8.55A2 2 0 0 1 14.93 10.55L14.93 12.41A2 2 0 0 1 12.93 14.41L11.41 14.41A0.48 0.48 0 0 1 10.93 13.93L10.93 9.03A0.48 0.48 0 0 1 11.41 8.55Z"/> </g>');
var Headset = /* @__PURE__ */ createStrokeIcon("headset", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.79 5.53A5.25 5.25 0 0 1 13.21 5.53"/> <path d="M12.88 6L12.75 6A2 2 0 0 1 14.75 8L14.75 9.49A2 2 0 0 1 12.75 11.49L11.52 11.49A0.51 0.51 0 0 1 11.01 10.99L11.01 6.51A0.51 0.51 0 0 1 11.52 6Z"/> <path d="M3.12 6L3.25 6A2 2 0 0 0 1.25 8L1.25 9.49A2 2 0 0 0 3.25 11.49L4.48 11.49A0.51 0.51 0 0 0 4.99 10.99L4.99 6.51A0.51 0.51 0 0 0 4.48 6Z"/> <path d="M13.25 11.31L13.25 12.48A2.48 2.48 0 0 1 10.77 14.96L7.97 14.96"/> </g>');
var Heart = /* @__PURE__ */ createStrokeIcon("heart", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 4.63Q9.41 2.42 12.25 2.24Q14.7 2.41 15.2 5.53Q15.05 7.02 14.15 7.91L8 13.86L1.85 7.91Q0.95 7.02 0.8 5.53Q1.3 2.41 3.75 2.24Q6.59 2.42 8 4.63Z"/> </g>');
var Hexagon = /* @__PURE__ */ createStrokeIcon("hexagon", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 0.76L14.33 4.48L14.33 11.52L8 15.24L1.67 11.52L1.67 4.48Z"/> </g>');
var History = /* @__PURE__ */ createStrokeIcon("history", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M14.43 7.02A6.51 6.51 0 1 0 13.5 11.48"/> <path d="M8 4.97L8 8L4.95 8"/> <path d="M10.45 10.51L14.51 10.51L14.51 14.55"/> </g>');
var Hourglass = /* @__PURE__ */ createStrokeIcon("hourglass", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.97 1.81L13.03 1.81L13.03 4.19L8 8.21L8 8.21L2.97 4.19Z"/> <path d="M2.97 14.19L13.03 14.19L13.03 11.81L8 7.79L8 7.79L2.97 11.81Z"/> </g>');
var House = /* @__PURE__ */ createStrokeIcon("house", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 1.24L14.51 6.23L14.51 14.51L9.98 14.51L9.98 10.67A0.65 0.65 0 0 0 9.33 10.02L6.71 10.02A0.65 0.65 0 0 0 6.06 10.67L6.06 14.51L1.49 14.51L1.49 6.23Z"/> </g>');
var ICircle = /* @__PURE__ */ createStrokeIcon("i-circle", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 8.97L8 11.03"/> <circle cx="8" cy="8" r="7.01"/> <circle cx="8" cy="5.49" r="1.04" fill="currentColor" stroke="none"/> </g>');
var ImageSquare = /* @__PURE__ */ createStrokeIcon("image-square", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.99 1.49L13.01 1.49A1.49 1.49 0 0 1 14.51 2.99L14.51 13.01A1.49 1.49 0 0 1 13.01 14.51L2.99 14.51A1.49 1.49 0 0 1 1.49 13.01L1.49 2.99A1.49 1.49 0 0 1 2.99 1.49Z"/> <path d="M1.65 12.21L6 8.24L11.95 13.71"/> <circle cx="10" cy="6" r="1.47"/> </g>');
var Image = /* @__PURE__ */ createStrokeIcon("image", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.07 2.48L13.93 2.48A1 1 0 0 1 14.93 3.48L14.93 12.48A1 1 0 0 1 13.93 13.48L2.07 13.48A1 1 0 0 1 1.07 12.48L1.07 3.48A1 1 0 0 1 2.07 2.48Z"/> <path d="M1.12 11.57L5.49 7.21L11.97 13.17"/> <circle cx="10.77" cy="6.51" r="1.37"/> </g>');
var Inbox = /* @__PURE__ */ createStrokeIcon("inbox", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.6 1.45L11.4 1.45L12.26 1.9A0.53 0.53 0 0 1 12.74 2.29L14.47 8.41L14.47 14.03A0.48 0.48 0 0 1 13.99 14.51L2.01 14.51A0.48 0.48 0 0 1 1.53 14.03L1.53 8.41L3.29 2.18A0.53 0.53 0 0 1 3.61 1.82Z"/> <path d="M1.53 8.43L5.01 8.43L5.87 10.48L10.13 10.48L10.99 8.43L14.47 8.43"/> </g>');
var Infinity = /* @__PURE__ */ createStrokeIcon("infinity", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M5.91 5.48A3.13 3.13 0 1 0 5.91 10.52"/> <path d="M10.09 10.52A3.13 3.13 0 1 0 10.09 5.48"/> <path d="M5.91 5.48L10.09 10.52"/> <path d="M5.91 10.52L10.09 5.48"/> </g>');
var Inspect = /* @__PURE__ */ createStrokeIcon("inspect", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M14.47 4L14.47 2.52A0.95 0.95 0 0 0 13.52 1.57L2.52 1.57A0.95 0.95 0 0 0 1.57 2.52L1.57 13.48A0.95 0.95 0 0 0 2.52 14.43L6.03 14.43"/> <path d="M6.2 7.4L14.55 7.51L10.72 9.89L10.49 14.53Z"/> </g>');
var IssueClosed = /* @__PURE__ */ createStrokeIcon("issue-closed", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.96 8.27L7.31 10.39L11.49 6.21"/> <circle cx="8" cy="8" r="7.01"/> </g>');
var IssueDraft = /* @__PURE__ */ createStrokeIcon("issue-draft", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M6.66 1.13A7 7 0 0 1 9.34 1.13"/> <path d="M11.92 2.19A7 7 0 0 1 13.81 4.08"/> <path d="M14.87 6.66A7 7 0 0 1 14.87 9.34"/> <path d="M13.81 11.92A7 7 0 0 1 11.92 13.81"/> <path d="M9.34 14.87A7 7 0 0 1 6.66 14.87"/> <path d="M4.08 13.81A7 7 0 0 1 2.19 11.92"/> <path d="M1.13 9.34A7 7 0 0 1 1.13 6.66"/> <path d="M2.19 4.08A7 7 0 0 1 4.08 2.19"/> <circle cx="8" cy="8" r="1.25" fill="currentColor" stroke="none"/> </g>');
var Issue = /* @__PURE__ */ createStrokeIcon("issue", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <circle cx="8" cy="8" r="7.01"/> <circle cx="8" cy="8" r="1.25" fill="currentColor" stroke="none"/> </g>');
var Joystick = /* @__PURE__ */ createStrokeIcon("joystick", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <circle cx="8" cy="2.75" r="2"/> <path d="M8 4.75V8.48"/> <path d="M5 6.1L2.14 7.61A1 1 0 0 0 2.14 9.38L7.1 12.03A1.9 1.9 0 0 0 8.9 12.03L13.86 9.38A1 1 0 0 0 13.86 7.61L11 6.1"/> <path d="M1.6 8.49V11.42A1 1 0 0 0 2.12 12.3L6.52 14.68A3.1 3.1 0 0 0 9.48 14.68L13.88 12.3A1 1 0 0 0 14.4 11.42V8.49"/> </g>');
var Json = /* @__PURE__ */ createStrokeIcon("json", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M6.03 1.57L4.64 1.57A1.23 1.23 0 0 0 3.41 2.8L3.41 5.63Q3.41 7.36 1.2 8Q3.41 8.64 3.41 10.37L3.41 13.2A1.23 1.23 0 0 0 4.64 14.43L6.03 14.43"/> <path d="M9.97 1.57L11.36 1.57A1.23 1.23 0 0 1 12.59 2.8L12.59 5.63Q12.59 7.36 14.8 8Q12.59 8.64 12.59 10.37L12.59 13.2A1.23 1.23 0 0 1 11.36 14.43L9.97 14.43"/> </g>');
var Key = /* @__PURE__ */ createStrokeIcon("key", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M0.99 11.5V8H8.99"/> <path d="M4 8V10.51"/> <path d="M8.99 8A3.01 4 0 0 1 15.01 8A3.01 4 0 1 1 8.99 8Z"/> </g>');
var KeyboardTab = /* @__PURE__ */ createStrokeIcon("keyboard-tab", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M14.51 1.45L14.51 14.55"/> <path d="M1.43 8L10.67 8"/> <path d="M7.91 4.45L11.55 8L7.91 11.55"/> </g>');
var Keyboard = /* @__PURE__ */ createStrokeIcon("keyboard", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.99 2.61L14.01 2.61A0.95 0.95 0 0 1 14.95 3.55L14.95 12.45A0.95 0.95 0 0 1 14.01 13.39L1.99 13.39A0.95 0.95 0 0 1 1.05 12.45L1.05 3.55A0.95 0.95 0 0 1 1.99 2.61Z"/> <circle cx="4.75" cy="6.4" r="1.03" fill="currentColor" stroke="none"/> <circle cx="8" cy="6.4" r="1.03" fill="currentColor" stroke="none"/> <circle cx="11.25" cy="6.4" r="1.03" fill="currentColor" stroke="none"/> <circle cx="6.38" cy="9.6" r="1.03" fill="currentColor" stroke="none"/> <circle cx="9.62" cy="9.6" r="1.03" fill="currentColor" stroke="none"/> </g>');
var Laptop = /* @__PURE__ */ createStrokeIcon("laptop", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.97 2.55L13.03 2.55A0.43 0.43 0 0 1 13.45 2.97L13.45 9.15A0.43 0.43 0 0 1 13.03 9.57L2.97 9.57A0.43 0.43 0 0 1 2.55 9.15L2.55 2.97A0.43 0.43 0 0 1 2.97 2.55Z"/> <path d="M2.29 9.57L13.71 9.57L15.25 13.39L0.75 13.39Z"/> </g>');
var Layers = /* @__PURE__ */ createStrokeIcon("layers", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 0.98L14.85 4.75L8 8.51L1.15 4.75Z"/> <path d="M1.15 8.09L8 11.72L14.85 8.09"/> <path d="M1.15 11.36L8 14.99L14.85 11.36"/> </g>');
var LayoutBento = /* @__PURE__ */ createStrokeIcon("layout-bento", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.89 1.49L6.11 1.49A0.4 0.4 0 0 1 6.51 1.89L6.51 8.11A0.4 0.4 0 0 1 6.11 8.51L1.89 8.51A0.4 0.4 0 0 1 1.49 8.11L1.49 1.89A0.4 0.4 0 0 1 1.89 1.49Z"/> <path d="M1.89 11.49L6.11 11.49A0.4 0.4 0 0 1 6.51 11.89L6.51 14.11A0.4 0.4 0 0 1 6.11 14.51L1.89 14.51A0.4 0.4 0 0 1 1.49 14.11L1.49 11.89A0.4 0.4 0 0 1 1.89 11.49Z"/> <path d="M9.89 1.49L14.11 1.49A0.4 0.4 0 0 1 14.51 1.89L14.51 4.11A0.4 0.4 0 0 1 14.11 4.51L9.89 4.51A0.4 0.4 0 0 1 9.49 4.11L9.49 1.89A0.4 0.4 0 0 1 9.89 1.49Z"/> <path d="M9.89 7.49L14.11 7.49A0.4 0.4 0 0 1 14.51 7.89L14.51 14.11A0.4 0.4 0 0 1 14.11 14.51L9.89 14.51A0.4 0.4 0 0 1 9.49 14.11L9.49 7.89A0.4 0.4 0 0 1 9.89 7.49Z"/> </g>');
var LayoutDialog = /* @__PURE__ */ createStrokeIcon("layout-dialog", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.92 2.51L14.08 2.51A0.95 0.95 0 0 1 15.03 3.46L15.03 12.54A0.95 0.95 0 0 1 14.08 13.49L1.92 13.49A0.95 0.95 0 0 1 0.97 12.54L0.97 3.46A0.95 0.95 0 0 1 1.92 2.51Z"/> <path d="M4.49 5.76L11.51 5.76L11.51 10.24L4.49 10.24Z"/> </g>');
var LayoutEmpty = /* @__PURE__ */ createStrokeIcon("layout-empty", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.92 2.51L14.08 2.51A0.95 0.95 0 0 1 15.03 3.46L15.03 12.54A0.95 0.95 0 0 1 14.08 13.49L1.92 13.49A0.95 0.95 0 0 1 0.97 12.54L0.97 3.46A0.95 0.95 0 0 1 1.92 2.51Z"/> </g>');
var LayoutFloatingWindow = /* @__PURE__ */ createStrokeIcon("layout-floating-window", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.92 2.51L14.08 2.51A0.95 0.95 0 0 1 15.03 3.46L15.03 12.54A0.95 0.95 0 0 1 14.08 13.49L1.92 13.49A0.95 0.95 0 0 1 0.97 12.54L0.97 3.46A0.95 0.95 0 0 1 1.92 2.51Z"/> <path d="M7.95 7.76L12.07 7.76L12.07 10.51L7.95 10.51Z"/> </g>');
var LayoutPanelBottomDock = /* @__PURE__ */ createStrokeIcon("layout-panel-bottom-dock", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.92 2.51L14.08 2.51A0.95 0.95 0 0 1 15.03 3.46L15.03 12.54A0.95 0.95 0 0 1 14.08 13.49L1.92 13.49A0.95 0.95 0 0 1 0.97 12.54L0.97 3.46A0.95 0.95 0 0 1 1.92 2.51Z"/> <path d="M0.99 10L15.01 10"/> <path d="M5.98 5.25L8 7.23L10.02 5.25"/> </g>');
var LayoutPanelBottomOn = /* @__PURE__ */ createStrokeIcon("layout-panel-bottom-on", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.92 2.51L14.08 2.51A0.95 0.95 0 0 1 15.03 3.46L15.03 12.54A0.95 0.95 0 0 1 14.08 13.49L1.92 13.49A0.95 0.95 0 0 1 0.97 12.54L0.97 3.46A0.95 0.95 0 0 1 1.92 2.51Z"/> </g> <rect x="1.60" y="9.39" width="12.80" height="3.47" rx="0.3" fill="currentColor" stroke="none"/>');
var LayoutPanelBottomUndock = /* @__PURE__ */ createStrokeIcon("layout-panel-bottom-undock", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.92 2.51L14.08 2.51A0.95 0.95 0 0 1 15.03 3.46L15.03 12.54A0.95 0.95 0 0 1 14.08 13.49L1.92 13.49A0.95 0.95 0 0 1 0.97 12.54L0.97 3.46A0.95 0.95 0 0 1 1.92 2.51Z"/> <path d="M0.99 10L15.01 10"/> <path d="M5.98 7.29L8 5.28L10.02 7.29"/> </g>');
var LayoutPanelBottom = /* @__PURE__ */ createStrokeIcon("layout-panel-bottom", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.92 2.51L14.08 2.51A0.95 0.95 0 0 1 15.03 3.46L15.03 12.54A0.95 0.95 0 0 1 14.08 13.49L1.92 13.49A0.95 0.95 0 0 1 0.97 12.54L0.97 3.46A0.95 0.95 0 0 1 1.92 2.51Z"/> <path d="M0.99 10L15.01 10"/> </g>');
var LayoutSidebarLeftDock = /* @__PURE__ */ createStrokeIcon("layout-sidebar-left-dock", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.92 2.51L14.08 2.51A0.95 0.95 0 0 1 15.03 3.46L15.03 12.54A0.95 0.95 0 0 1 14.08 13.49L1.92 13.49A0.95 0.95 0 0 1 0.97 12.54L0.97 3.46A0.95 0.95 0 0 1 1.92 2.51Z"/> <path d="M4.51 2.51L4.51 13.49"/> <path d="M10.55 6L8.54 8L10.55 10"/> </g>');
var LayoutSidebarLeftOn = /* @__PURE__ */ createStrokeIcon("layout-sidebar-left-on", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.92 2.51L14.08 2.51A0.95 0.95 0 0 1 15.03 3.46L15.03 12.54A0.95 0.95 0 0 1 14.08 13.49L1.92 13.49A0.95 0.95 0 0 1 0.97 12.54L0.97 3.46A0.95 0.95 0 0 1 1.92 2.51Z"/> </g> <rect x="1.60" y="3.15" width="3.52" height="9.71" rx="0.3" fill="currentColor" stroke="none"/>');
var LayoutSidebarLeftUndock = /* @__PURE__ */ createStrokeIcon("layout-sidebar-left-undock", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.92 2.51L14.08 2.51A0.95 0.95 0 0 1 15.03 3.46L15.03 12.54A0.95 0.95 0 0 1 14.08 13.49L1.92 13.49A0.95 0.95 0 0 1 0.97 12.54L0.97 3.46A0.95 0.95 0 0 1 1.92 2.51Z"/> <path d="M4.51 2.51L4.51 13.49"/> <path d="M8.71 6L10.71 8L8.71 10"/> </g>');
var LayoutSidebarLeft = /* @__PURE__ */ createStrokeIcon("layout-sidebar-left", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.92 2.51L14.08 2.51A0.95 0.95 0 0 1 15.03 3.46L15.03 12.54A0.95 0.95 0 0 1 14.08 13.49L1.92 13.49A0.95 0.95 0 0 1 0.97 12.54L0.97 3.46A0.95 0.95 0 0 1 1.92 2.51Z"/> <path d="M4.51 2.51L4.51 13.49"/> </g>');
var LayoutSidebarRightDock = /* @__PURE__ */ createStrokeIcon("layout-sidebar-right-dock", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.92 2.51L14.08 2.51A0.95 0.95 0 0 1 15.03 3.46L15.03 12.54A0.95 0.95 0 0 1 14.08 13.49L1.92 13.49A0.95 0.95 0 0 1 0.97 12.54L0.97 3.46A0.95 0.95 0 0 1 1.92 2.51Z"/> <path d="M11.49 2.51L11.49 13.49"/> <path d="M5.45 5.98L7.46 8L5.45 10.02"/> </g>');
var LayoutSidebarRightOn = /* @__PURE__ */ createStrokeIcon("layout-sidebar-right-on", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.92 2.51L14.08 2.51A0.95 0.95 0 0 1 15.03 3.46L15.03 12.54A0.95 0.95 0 0 1 14.08 13.49L1.92 13.49A0.95 0.95 0 0 1 0.97 12.54L0.97 3.46A0.95 0.95 0 0 1 1.92 2.51Z"/> </g> <rect x="10.88" y="3.15" width="3.52" height="9.71" rx="0.3" fill="currentColor" stroke="none"/>');
var LayoutSidebarRightUndock = /* @__PURE__ */ createStrokeIcon("layout-sidebar-right-undock", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.92 2.51L14.08 2.51A0.95 0.95 0 0 1 15.03 3.46L15.03 12.54A0.95 0.95 0 0 1 14.08 13.49L1.92 13.49A0.95 0.95 0 0 1 0.97 12.54L0.97 3.46A0.95 0.95 0 0 1 1.92 2.51Z"/> <path d="M11.49 2.51L11.49 13.49"/> <path d="M7.29 6L5.29 8L7.29 10"/> </g>');
var LayoutSidebarRight = /* @__PURE__ */ createStrokeIcon("layout-sidebar-right", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.92 2.51L14.08 2.51A0.95 0.95 0 0 1 15.03 3.46L15.03 12.54A0.95 0.95 0 0 1 14.08 13.49L1.92 13.49A0.95 0.95 0 0 1 0.97 12.54L0.97 3.46A0.95 0.95 0 0 1 1.92 2.51Z"/> <path d="M11.49 2.51L11.49 13.49"/> </g>');
var LayoutSplitHorizontalDashed = /* @__PURE__ */ createStrokeIcon("layout-split-horizontal-dashed", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.92 2.51L8 2.51L8 13.49L1.92 13.49A0.95 0.95 0 0 1 0.97 12.54L0.97 3.46A0.95 0.95 0 0 1 1.92 2.51Z"/> <path d="M10.18 2.51L11.1 2.51"/> <path d="M10.18 13.49L11.1 13.49"/> <path d="M13.17 2.51L14.08 2.51A0.95 0.95 0 0 1 15.03 3.46L15.03 4.47"/> <path d="M13.17 13.49L14.08 13.49A0.95 0.95 0 0 0 15.03 12.54L15.03 11.53"/> <path d="M15.03 7.06L15.03 8.94"/> </g>');
var LayoutSplitHorizontalRightDock = /* @__PURE__ */ createStrokeIcon("layout-split-horizontal-right-dock", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.92 2.51L14.08 2.51A0.95 0.95 0 0 1 15.03 3.46L15.03 12.54A0.95 0.95 0 0 1 14.08 13.49L1.92 13.49A0.95 0.95 0 0 1 0.97 12.54L0.97 3.46A0.95 0.95 0 0 1 1.92 2.51Z"/> <path d="M8 2.51L8 13.49"/> <path d="M3.61 6L5.58 8L3.61 10"/> </g>');
var LayoutSplitHorizontalRightUndock = /* @__PURE__ */ createStrokeIcon("layout-split-horizontal-right-undock", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.92 2.51L14.08 2.51A0.95 0.95 0 0 1 15.03 3.46L15.03 12.54A0.95 0.95 0 0 1 14.08 13.49L1.92 13.49A0.95 0.95 0 0 1 0.97 12.54L0.97 3.46A0.95 0.95 0 0 1 1.92 2.51Z"/> <path d="M8 2.51L8 13.49"/> <path d="M5.43 6L3.42 8L5.43 10"/> </g>');
var LayoutSplitHorizontal = /* @__PURE__ */ createStrokeIcon("layout-split-horizontal", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.92 2.51L14.08 2.51A0.95 0.95 0 0 1 15.03 3.46L15.03 12.54A0.95 0.95 0 0 1 14.08 13.49L1.92 13.49A0.95 0.95 0 0 1 0.97 12.54L0.97 3.46A0.95 0.95 0 0 1 1.92 2.51Z"/> <path d="M8 2.51L8 13.49"/> </g>');
var LayoutSplitVertical = /* @__PURE__ */ createStrokeIcon("layout-split-vertical", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.92 2.51L14.08 2.51A0.95 0.95 0 0 1 15.03 3.46L15.03 12.54A0.95 0.95 0 0 1 14.08 13.49L1.92 13.49A0.95 0.95 0 0 1 0.97 12.54L0.97 3.46A0.95 0.95 0 0 1 1.92 2.51Z"/> <path d="M0.99 8L15.01 8"/> </g>');
var Leaf = /* @__PURE__ */ createStrokeIcon("leaf", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M14.51 1.51L14.51 4.4Q14.33 8.58 11.51 11.25Q8.89 13.53 5.43 13.45L2.99 13.45L2.51 12.85L2.51 10.25Q2.79 6.5 5.25 3.98Q7.57 1.66 11.5 1.51Z"/> <path d="M8.48 7.47L0.99 15.03"/> </g>');
var Lego = /* @__PURE__ */ createStrokeIcon("lego", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.92 4.87L14.08 4.87A0.85 0.85 0 0 1 14.93 5.72L14.93 12.63A0.85 0.85 0 0 1 14.08 13.48L1.92 13.48A0.85 0.85 0 0 1 1.07 12.63L1.07 5.72A0.85 0.85 0 0 1 1.92 4.87Z"/> <path d="M3.29 5.13L3.29 2.51L6.55 2.51L6.55 5.13"/> <path d="M9.45 5.13L9.45 2.51L12.71 2.51L12.71 5.13"/> </g>');
var Library = /* @__PURE__ */ createStrokeIcon("library", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M7.51 1.72L7.51 14.28"/> <path d="M11.01 1.72L11.01 14.28"/> <path d="M14.51 1.72L14.51 14.28"/> <path d="M5.03 3.69L1.47 14.35"/> </g>');
var LightbulbSparkle = /* @__PURE__ */ createStrokeIcon("lightbulb-sparkle", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M7.46 3.53L9.05 6.95L12.47 8.54A0.52 0.52 0 0 1 12.47 9.48L9.05 11.07L7.46 14.49A0.52 0.52 0 0 1 6.52 14.49L4.93 11.07L1.51 9.48A0.52 0.52 0 0 1 1.51 8.54L4.93 6.95L6.52 3.53A0.52 0.52 0 0 1 7.46 3.53Z"/> <path d="M12.75 0.9L13.51 2.49L15.1 3.25L13.51 4.01L12.75 5.6L11.99 4.01L10.4 3.25L11.99 2.49Z"/> </g>');
var Lightbulb = /* @__PURE__ */ createStrokeIcon("lightbulb", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M5.49 12.3L5.49 10.53L5.21 10.16A5.01 5.01 0 1 1 10.79 10.16L10.51 10.53L10.51 12.3"/> <path d="M5.35 12.3L6.64 15.03L9.36 15.03L10.65 12.3"/> <path d="M5.49 12.3L10.51 12.3"/> </g>');
var Lightning = /* @__PURE__ */ createStrokeIcon("lightning", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8.49 0.73L8.49 6L14.03 6L7.51 15.26L7.51 10L1.97 10Z"/> </g>');
var LinkExternal = /* @__PURE__ */ createStrokeIcon("link-external", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M5.27 1.49L13.81 1.49A0.7 0.7 0 0 1 14.51 2.19L14.51 10.77A0.7 0.7 0 0 1 13.81 11.47L5.27 11.47A0.7 0.7 0 0 1 4.57 10.77L4.57 2.19A0.7 0.7 0 0 1 5.27 1.49Z"/> <path d="M1.53 12.95L1.53 13.97A0.54 0.54 0 0 0 2.07 14.51L3.05 14.51"/> <path d="M8.06 4.55L11.47 4.55L11.47 7.94"/> <path d="M11.47 4.55L7.57 8.45"/> <path d="M5.49 14.51L7.05 14.51"/> <path d="M9.49 14.51L11.05 14.51"/> <path d="M1.53 8.99L1.53 10.55"/> <path d="M1.53 4.99L1.53 6.55"/> </g>');
var Link = /* @__PURE__ */ createStrokeIcon("link", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.04 6.99L2.5 8.53A3.51 3.51 0 0 0 7.47 13.5L8.99 11.98"/> <path d="M11.96 9.01L13.5 7.47A3.51 3.51 0 0 0 8.53 2.5L7.01 4.02"/> <path d="M6 10L10 6"/> </g>');
var ListBullets = /* @__PURE__ */ createStrokeIcon("list-bullets", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M6.47 3.01L14.55 3.01"/> <path d="M6.47 8L14.55 8"/> <path d="M6.47 12.99L14.55 12.99"/> <circle cx="2.27" cy="3.01" r="1.27" fill="currentColor" stroke="none"/> <circle cx="2.27" cy="8" r="1.27" fill="currentColor" stroke="none"/> <circle cx="2.27" cy="12.99" r="1.27" fill="currentColor" stroke="none"/> </g>');
var ListChecks = /* @__PURE__ */ createStrokeIcon("list-checks", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.23 2.47L2.49 3.67L4.79 1.45"/> <path d="M7.48 2.97L14.55 2.97"/> <path d="M1.23 7.5L2.49 8.71L4.79 6.49"/> <path d="M7.48 8L14.55 8"/> <path d="M1.23 12.53L2.49 13.74L4.79 11.52"/> <path d="M7.48 13.03L14.55 13.03"/> </g>');
var ListOrdered = /* @__PURE__ */ createStrokeIcon("list-ordered", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M5.57 3.49L14.43 3.49"/> <path d="M5.57 7.49L14.43 7.49"/> <path d="M5.57 11.49L14.43 11.49"/> <circle cx="2.53" cy="2.69" r="0.35" fill="currentColor" stroke="none"/> <circle cx="2.67" cy="2.59" r="0.35" fill="currentColor" stroke="none"/> <circle cx="2.8" cy="2.49" r="0.35" fill="currentColor" stroke="none"/> <circle cx="2.88" cy="2.43" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.01" cy="2.29" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.01" cy="2.46" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.01" cy="2.63" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.01" cy="2.81" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.01" cy="2.98" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.01" cy="3.15" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.01" cy="3.32" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.01" cy="3.49" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.01" cy="3.66" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.01" cy="3.83" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.01" cy="4" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.01" cy="4.17" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.01" cy="4.34" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.01" cy="4.51" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.01" cy="4.67" r="0.35" fill="currentColor" stroke="none"/> <circle cx="2.41" cy="6.76" r="0.35" fill="currentColor" stroke="none"/> <circle cx="2.51" cy="6.62" r="0.35" fill="currentColor" stroke="none"/> <circle cx="2.64" cy="6.51" r="0.35" fill="currentColor" stroke="none"/> <circle cx="2.79" cy="6.44" r="0.35" fill="currentColor" stroke="none"/> <circle cx="2.96" cy="6.41" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.13" cy="6.43" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.29" cy="6.49" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.43" cy="6.59" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.53" cy="6.72" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.6" cy="6.88" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.63" cy="7.04" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.61" cy="7.21" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.54" cy="7.37" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.44" cy="7.5" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.32" cy="7.63" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.2" cy="7.75" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.08" cy="7.87" r="0.35" fill="currentColor" stroke="none"/> <circle cx="2.96" cy="7.98" r="0.35" fill="currentColor" stroke="none"/> <circle cx="2.84" cy="8.1" r="0.35" fill="currentColor" stroke="none"/> <circle cx="2.71" cy="8.22" r="0.35" fill="currentColor" stroke="none"/> <circle cx="2.59" cy="8.34" r="0.35" fill="currentColor" stroke="none"/> <circle cx="2.47" cy="8.46" r="0.35" fill="currentColor" stroke="none"/> <circle cx="2.35" cy="8.58" r="0.35" fill="currentColor" stroke="none"/> <circle cx="2.32" cy="8.67" r="0.35" fill="currentColor" stroke="none"/> <circle cx="2.49" cy="8.68" r="0.35" fill="currentColor" stroke="none"/> <circle cx="2.66" cy="8.68" r="0.35" fill="currentColor" stroke="none"/> <circle cx="2.83" cy="8.69" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3" cy="8.69" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.17" cy="8.7" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.34" cy="8.71" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.51" cy="8.71" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.65" cy="8.72" r="0.35" fill="currentColor" stroke="none"/> <circle cx="2.44" cy="10.72" r="0.35" fill="currentColor" stroke="none"/> <circle cx="2.52" cy="10.57" r="0.35" fill="currentColor" stroke="none"/> <circle cx="2.64" cy="10.45" r="0.35" fill="currentColor" stroke="none"/> <circle cx="2.79" cy="10.37" r="0.35" fill="currentColor" stroke="none"/> <circle cx="2.96" cy="10.34" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.13" cy="10.34" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.29" cy="10.4" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.43" cy="10.49" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.54" cy="10.62" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.6" cy="10.78" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.62" cy="10.95" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.59" cy="11.11" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.5" cy="11.26" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.38" cy="11.38" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.23" cy="11.46" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.16" cy="11.58" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.26" cy="11.69" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.4" cy="11.79" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.5" cy="11.92" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.55" cy="12.08" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.56" cy="12.25" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.51" cy="12.42" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.42" cy="12.56" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.29" cy="12.67" r="0.35" fill="currentColor" stroke="none"/> <circle cx="3.14" cy="12.74" r="0.35" fill="currentColor" stroke="none"/> <circle cx="2.97" cy="12.76" r="0.35" fill="currentColor" stroke="none"/> <circle cx="2.8" cy="12.73" r="0.35" fill="currentColor" stroke="none"/> <circle cx="2.65" cy="12.65" r="0.35" fill="currentColor" stroke="none"/> <circle cx="2.53" cy="12.53" r="0.35" fill="currentColor" stroke="none"/> <circle cx="2.45" cy="12.38" r="0.35" fill="currentColor" stroke="none"/> <circle cx="2.42" cy="12.28" r="0.35" fill="currentColor" stroke="none"/> </g>');
var ListTodoSubtask = /* @__PURE__ */ createStrokeIcon("list-todo-subtask", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M7.46 4L15.05 4"/> <path d="M11.46 12L15.05 12"/> <circle cx="3.01" cy="4" r="2"/> <circle cx="7.01" cy="12" r="2"/> </g>');
var ListTodo = /* @__PURE__ */ createStrokeIcon("list-todo", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M9.43 4L14.57 4"/> <path d="M9.43 12L14.57 12"/> <circle cx="4" cy="4" r="2.53"/> <circle cx="4" cy="12" r="2.53"/> </g>');
var ListX = /* @__PURE__ */ createStrokeIcon("list-x", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.45 2.51L14.55 2.51"/> <path d="M1.45 6.16L14.55 6.16"/> <path d="M1.45 9.84L6.55 9.84"/> <path d="M1.45 13.49L6.55 13.49"/> <path d="M10 10L14.53 14.53"/> <path d="M14.53 10L10 14.53"/> </g>');
var LockLocked = /* @__PURE__ */ createStrokeIcon("lock-locked", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.45 7.01L13.55 7.01A0.95 0.95 0 0 1 14.51 7.97L14.51 13.55A0.95 0.95 0 0 1 13.55 14.51L2.45 14.51A0.95 0.95 0 0 1 1.49 13.55L1.49 7.97A0.95 0.95 0 0 1 2.45 7.01Z"/> <path d="M4.49 7.01L4.49 4.97A3.51 3.51 0 0 1 11.51 4.97L11.51 7.01"/> </g>');
var LockUnlocked = /* @__PURE__ */ createStrokeIcon("lock-unlocked", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.45 7.01L13.55 7.01A0.95 0.95 0 0 1 14.51 7.97L14.51 13.55A0.95 0.95 0 0 1 13.55 14.51L2.45 14.51A0.95 0.95 0 0 1 1.49 13.55L1.49 7.97A0.95 0.95 0 0 1 2.45 7.01Z"/> <path d="M11.51 7.01L11.51 5.01A3.51 3.51 0 0 0 8 1.5L6.99 1.5"/> </g>');
var MacMini = /* @__PURE__ */ createStrokeIcon("mac-mini", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.96 4.51L14.04 4.51A0.99 0.99 0 0 1 15.03 5.5L15.03 10.5A0.99 0.99 0 0 1 14.04 11.49L1.96 11.49A0.99 0.99 0 0 1 0.97 10.5L0.97 5.5A0.99 0.99 0 0 1 1.96 4.51Z"/> <path d="M4 7.21L4 8.79"/> <path d="M6.51 7.21L6.51 8.79"/> <circle cx="11.76" cy="8" r="0.88" fill="currentColor" stroke="none"/> </g>');
var MagicWand = /* @__PURE__ */ createStrokeIcon("magic-wand", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M9.01 6.99L1.49 14.51"/> <path d="M11.12 9.1L13.29 11.27"/> <path d="M11.94 6.99L15.05 6.99"/> <path d="M4.77 2.75L6.92 4.9"/> <path d="M13.25 2.75L11.1 4.89"/> <path d="M9.01 0.97L9.01 4.04"/> </g>');
var Magnet = /* @__PURE__ */ createStrokeIcon("magnet", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.49 1.49L1.49 8.04A6.51 6.51 0 0 0 14.51 8.04L14.51 1.49"/> <path d="M5.76 1.49L5.76 8.04A2.24 2.24 0 0 0 10.24 8.04L10.24 1.49"/> <path d="M1.49 1.49L5.76 1.49L5.76 4.51L1.49 4.51Z"/> <path d="M10.24 1.49L14.51 1.49L14.51 4.51L10.24 4.51Z"/> </g>');
var MagnifyingGlassFuzzy = /* @__PURE__ */ createStrokeIcon("magnifying-glass-fuzzy", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M10.98 9.04L14.57 12.49"/> <path d="M1.49 12.49L3.49 14.49L5.49 12.49L7.49 14.49L9.49 12.49L11.01 14"/> <circle cx="7.36" cy="5.39" r="4.13"/> </g>');
var MagnifyingGlassMinus = /* @__PURE__ */ createStrokeIcon("magnifying-glass-minus", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M10.45 10.45L14 14"/> <path d="M4.47 6.51L8.54 6.51"/> <circle cx="6.51" cy="6.51" r="5.01"/> </g>');
var MagnifyingGlassPlus = /* @__PURE__ */ createStrokeIcon("magnifying-glass-plus", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M10.45 10.45L14 14"/> <path d="M6.51 4.49L6.51 8.52"/> <path d="M4.49 6.51L8.52 6.51"/> <circle cx="6.51" cy="6.51" r="5.01"/> </g>');
var MagnifyingGlassSlashCircle = /* @__PURE__ */ createStrokeIcon("magnifying-glass-slash-circle", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M6.78 1.52A5 5 0 1 0 10.63 9.16"/> <path d="M10.45 10.45L14 14"/> <path d="M10.29 1.8L14.14 5.64"/> <circle cx="12.21" cy="3.72" r="2.75"/> </g>');
var MagnifyingGlassSparkle = /* @__PURE__ */ createStrokeIcon("magnifying-glass-sparkle", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M6.51 1.49A5.02 5.02 0 1 0 10.06 10.06L14 14"/> <path d="M12.29 0.91L13.11 2.89L15.09 3.71A0.31 0.31 0 0 1 15.09 4.29L13.11 5.11L12.29 7.09A0.31 0.31 0 0 1 11.71 7.09L10.89 5.11L8.91 4.29A0.31 0.31 0 0 1 8.91 3.71L10.89 2.89L11.71 0.91A0.31 0.31 0 0 1 12.29 0.91Z"/> </g>');
var MagnifyingGlass = /* @__PURE__ */ createStrokeIcon("magnifying-glass", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M10.45 10.45L14 14"/> <circle cx="6.49" cy="6.49" r="5.01"/> </g>');
var Mail = /* @__PURE__ */ createStrokeIcon("mail", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.97 2.48L14.03 2.48A1 1 0 0 1 15.03 3.48L15.03 12.52A1 1 0 0 1 14.03 13.52L1.97 13.52A1 1 0 0 1 0.97 12.52L0.97 3.48A1 1 0 0 1 1.97 2.48Z"/> <path d="M1.13 2.79L8 9.32L14.87 2.79"/> </g>');
var MapPin = /* @__PURE__ */ createStrokeIcon("map-pin", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 15.26L3.61 9.63A5.56 5.56 0 1 1 12.39 9.63L8 15.26Z"/> <circle cx="8" cy="6.24" r="1.63"/> </g>');
var Map = /* @__PURE__ */ createStrokeIcon("map", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.49 5.98L6.26 5.98L9.76 1.49L14.51 1.49L14.51 10.02L9.76 10.02L6.26 14.51L1.49 14.51Z"/> <path d="M6.26 5.98L6.26 14.51"/> <path d="M9.76 1.49L9.76 10.02"/> </g>');
var Markdown = /* @__PURE__ */ createStrokeIcon("markdown", "0 0 16 16", "currentColor", '<path d="M12 3.63Q12.27 3.63 12.45 3.81Q12.64 4 12.64 4.27V10.24L14.56 8.32Q14.72 8.11 14.99 8.11Q15.25 8.11 15.44 8.29Q15.63 8.48 15.63 8.75Q15.63 9.01 15.47 9.17L12.43 12.21Q12.27 12.37 12 12.37Q11.73 12.37 11.57 12.21L8.53 9.17Q8.37 9.01 8.37 8.75Q8.37 8.48 8.56 8.29Q8.75 8.11 9.01 8.11Q9.28 8.11 9.44 8.32L11.36 10.24V4.27Q11.36 4 11.55 3.81Q11.73 3.63 12 3.63ZM6.45 3.89Q6.56 3.73 6.77 3.65Q6.99 3.57 7.17 3.65Q7.36 3.73 7.49 3.89Q7.63 4.05 7.63 4.27V11.73Q7.63 12 7.44 12.19Q7.25 12.37 6.99 12.37Q6.72 12.37 6.56 12.19Q6.4 12 6.4 11.73V6.08L4.53 9.33Q4.32 9.6 4 9.6Q3.68 9.6 3.47 9.33L3.36 9.17L1.65 6.08V6.4H1.6V11.73Q1.6 12 1.44 12.19Q1.28 12.37 1.01 12.37Q0.75 12.37 0.56 12.19Q0.37 12 0.37 11.73V4.16Q0.43 3.73 0.8 3.63Q1.01 3.57 1.23 3.65Q1.44 3.73 1.55 3.89L4 8.16Z"/>');
var MaskHappy = /* @__PURE__ */ createStrokeIcon("mask-happy", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.98 1.49L14.02 1.49L14.02 8.52A6.02 6.02 0 0 1 1.98 8.52Z"/> <path d="M4.87 8.8A3.21 3.21 0 0 0 11.13 8.8"/> <path d="M6.24 4.71L6.24 6.77"/> <path d="M9.76 4.71L9.76 6.77"/> </g>');
var MasksHappy = /* @__PURE__ */ createStrokeIcon("masks-happy", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.06 4L10.95 4L10.95 10.93A3.97 3.97 0 0 1 6.99 14.89L6.03 14.89A3.97 3.97 0 0 1 2.06 10.93Z"/> <path d="M4.58 10.59A1.99 1.99 0 0 0 8.43 10.59"/> <path d="M4.97 0.99L14 0.99L14 11.01"/> <path d="M5.25 6.99L5.25 8.5"/> <path d="M7.76 6.99L7.76 8.5"/> </g>');
var Mcp = /* @__PURE__ */ createStrokeIcon("mcp", "0 0 16 16", "currentColor", '<path d="M9.17 0.48Q10.29 0.48 11.04 1.28Q11.52 1.71 11.71 2.29Q11.89 2.88 11.79 3.47Q12.43 3.41 13.01 3.6Q13.6 3.79 14.08 4.21V4.27Q14.45 4.59 14.67 5.07Q14.88 5.55 14.88 6.08Q14.88 6.61 14.67 7.09Q14.45 7.57 14.08 7.95L8.64 13.33V13.44L9.76 14.61Q9.87 14.67 9.89 14.77Q9.92 14.88 9.92 14.99Q9.92 15.09 9.89 15.17Q9.87 15.25 9.73 15.39Q9.6 15.52 9.39 15.52Q9.17 15.52 9.01 15.36L7.89 14.24Q7.73 14.08 7.63 13.87Q7.52 13.65 7.52 13.41Q7.52 13.17 7.63 12.93Q7.73 12.69 7.89 12.53L13.33 7.2Q13.55 6.99 13.68 6.69Q13.81 6.4 13.81 6.08Q13.81 5.76 13.68 5.47Q13.55 5.17 13.33 4.96Q12.85 4.48 12.19 4.48Q11.52 4.48 11.04 4.96L6.51 9.39Q6.35 9.55 6.13 9.55Q5.92 9.55 5.81 9.44Q5.71 9.33 5.65 9.23Q5.6 9.12 5.6 9.04Q5.6 8.96 5.65 8.85Q5.71 8.75 5.76 8.69L10.29 4.21Q10.51 4 10.64 3.71Q10.77 3.41 10.77 3.09Q10.77 2.77 10.64 2.51Q10.51 2.24 10.29 2.03Q9.81 1.55 9.17 1.55Q8.53 1.55 8.05 2.03L2.03 7.89Q1.87 8.05 1.65 8.05Q1.44 8.05 1.33 7.95Q1.23 7.84 1.17 7.73Q1.12 7.63 1.12 7.52Q1.12 7.41 1.17 7.33Q1.23 7.25 1.28 7.15L7.31 1.28Q8.11 0.48 9.17 0.48ZM9.17 2.56Q9.39 2.56 9.52 2.69Q9.65 2.83 9.68 2.91Q9.71 2.99 9.71 3.09Q9.71 3.2 9.68 3.31Q9.65 3.41 9.55 3.47L5.12 7.84Q4.85 8.05 4.75 8.35Q4.64 8.64 4.64 8.96Q4.64 9.28 4.75 9.55Q4.85 9.81 5.12 10.03Q5.6 10.51 6.24 10.51Q6.88 10.51 7.36 10.03L11.79 5.71Q11.95 5.55 12.19 5.55Q12.43 5.55 12.53 5.65Q12.64 5.76 12.67 5.87Q12.69 5.97 12.69 6.08Q12.69 6.19 12.67 6.27Q12.64 6.35 12.59 6.4L8.11 10.77Q7.31 11.57 6.21 11.57Q5.12 11.57 4.37 10.77Q4 10.45 3.79 9.95Q3.57 9.44 3.57 8.93Q3.57 8.43 3.79 7.95Q4 7.47 4.37 7.09L8.8 2.72Q8.96 2.56 9.17 2.56Z"/>');
var Megaphone = /* @__PURE__ */ createStrokeIcon("megaphone", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M9.89 2.51L11.05 2.51L11.05 13.49L9.89 13.49L8.89 12.8L7.07 10.73L6.59 10.08L1.81 10.08A0.7 0.7 0 0 1 1.11 9.38L1.11 6.62A0.7 0.7 0 0 1 1.81 5.92L6.59 5.92L7.07 5.27L8.89 3.2Z"/> <path d="M3.19 10.3L4.99 14.55"/> <path d="M13.58 9.26L15.03 10.01"/> <path d="M13.58 6.74L15.03 5.99"/> </g>');
var Mention = /* @__PURE__ */ createStrokeIcon("mention", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M13 15.01L8 15.01A7.01 7.01 0 1 1 15 8.44"/> <path d="M10.81 5.47L10.81 8.37A2.1 2.1 0 0 0 15.01 8.37"/> <circle cx="8" cy="8" r="2.7"/> </g>');
var Menu = /* @__PURE__ */ createStrokeIcon("menu", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.45 3.01L14.55 3.01"/> <path d="M1.45 8L14.55 8"/> <path d="M1.45 12.99L14.55 12.99"/> </g>');
var Merge = /* @__PURE__ */ createStrokeIcon("merge", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 0.94L8 5.4Q8.2 8.65 10.24 10.56L14.53 14.5"/> <path d="M8 0.94L8 5.4Q7.8 8.65 5.76 10.56L1.47 14.5"/> <path d="M8 0.94L10.55 3.51"/> <path d="M8 0.94L5.45 3.51"/> </g>');
var Mic = /* @__PURE__ */ createStrokeIcon("mic", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 0.99L8 0.99A2.02 2.02 0 0 1 10.02 3.01L10.02 7.5A2.02 2.02 0 0 1 8 9.52L8 9.52A2.02 2.02 0 0 1 5.98 7.5L5.98 3.01A2.02 2.02 0 0 1 8 0.99Z"/> <path d="M3.01 5.97L3.01 7.52A4.99 4.99 0 0 0 12.99 7.52L12.99 5.97"/> <path d="M8 12.51L8 15.03"/> </g>');
var MinusCircle = /* @__PURE__ */ createStrokeIcon("minus-circle", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.95 8L11.05 8"/> <circle cx="8" cy="8" r="7.01"/> </g>');
var MinusSmall = /* @__PURE__ */ createStrokeIcon("minus-small", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.48 8L11.52 8"/> </g>');
var Minus = /* @__PURE__ */ createStrokeIcon("minus", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.97 8L14.03 8"/> </g>');
var Mobile = /* @__PURE__ */ createStrokeIcon("mobile", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.44 0.99L11.56 0.99A1.44 1.44 0 0 1 13 2.43L13 13.57A1.44 1.44 0 0 1 11.56 15.01L4.44 15.01A1.44 1.44 0 0 1 3 13.57L3 2.43A1.44 1.44 0 0 1 4.44 0.99Z"/> <path d="M6.72 11.76L9.28 11.76"/> </g>');
var MoonSparkle = /* @__PURE__ */ createStrokeIcon("moon-sparkle", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M6.53 1.14A7.01 7.01 0 1 0 14.85 9.49A5.99 5.99 0 0 1 6.53 1.14"/> <path d="M12.02 1.25Q12.77 3.26 14.79 4.01Q12.77 4.77 12.02 6.78Q11.27 4.77 9.25 4.01Q11.27 3.26 12.02 1.25Z"/> </g>');
var MoonZ = /* @__PURE__ */ createStrokeIcon("moon-z", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M6.53 1.14A7.01 7.01 0 1 0 14.85 9.49A5.99 5.99 0 0 1 6.53 1.14"/> <path d="M10.47 1.49L14.55 1.49L10.47 5.49L14.55 5.49"/> </g>');
var Moon = /* @__PURE__ */ createStrokeIcon("moon", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8.02 0.99A7.01 7.01 0 1 0 15.01 8.02A5.02 5.02 0 1 1 8.02 0.99"/> </g>');
var Music = /* @__PURE__ */ createStrokeIcon("music", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M5.59 12.26L5.59 2.93L14.47 1.6L14.47 10.27"/> <circle cx="3.23" cy="12.26" r="2.25"/> <circle cx="12.22" cy="10.27" r="2.25"/> </g>');
var Mute = /* @__PURE__ */ createStrokeIcon("mute", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 2.98L7.5 2.61L4.05 5.86L1.57 5.86A0.6 0.6 0 0 0 0.97 6.46L0.97 9.54A0.6 0.6 0 0 0 1.57 10.14L4.05 10.14L7.5 13.39L8 13.02Z"/> <path d="M10.99 5.98L15.03 10.02"/> <path d="M15.03 5.98L10.99 10.02"/> </g>');
var Newspaper = /* @__PURE__ */ createStrokeIcon("newspaper", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M15.04 2.99L15.04 11.97A1.52 1.52 0 0 1 12 11.97L12 2.51L1.01 2.51L1.01 11.6A1.89 1.89 0 0 0 2.91 13.49L13.52 13.49"/> <path d="M4.21 6.4L8.8 6.4"/> <path d="M4.21 9.6L8.8 9.6"/> </g>');
var Note = /* @__PURE__ */ createStrokeIcon("note", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.7 1.47L13.3 1.47A1.23 1.23 0 0 1 14.53 2.7L14.53 7.76L7.76 14.53L2.7 14.53A1.23 1.23 0 0 1 1.47 13.3L1.47 2.7A1.23 1.23 0 0 1 2.7 1.47Z"/> <path d="M8 8L8 13.71"/> <path d="M8 8L13.71 8"/> </g>');
var OneCircle = /* @__PURE__ */ createStrokeIcon("one-circle", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8.3 5.07L8.3 10.55"/> <path d="M6.29 7.09Q7.61 6.71 8.3 5.07"/> <circle cx="8" cy="8" r="7.01"/> </g>');
var Organization = /* @__PURE__ */ createStrokeIcon("organization", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M0.99 13.51L0.99 11.48A1.5 1.5 0 0 1 2.49 9.98L8.5 9.98A1.5 1.5 0 0 1 10 11.48L10 13.51"/> <path d="M10.49 1.98A2.53 2.53 0 0 1 10.49 7.03"/> <path d="M12.5 9.98L13.51 9.98A1.5 1.5 0 0 1 15.01 11.48L15.01 13.51"/> <circle cx="5.49" cy="4.51" r="2.52"/> </g>');
var Owl = /* @__PURE__ */ createStrokeIcon("owl", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M3.01 5.71L3.01 15.25L7.81 15.25A5.17 5.17 0 0 0 12.99 10.08L12.99 5.71"/> <path d="M3.04 5.15A2.48 2.48 0 0 1 7.97 5.41"/> <path d="M12.96 5.15A2.48 2.48 0 0 0 8.03 5.41"/> <path d="M8 5.33L8 6.53"/> <circle cx="8" cy="5.76" r="4.99"/> </g>');
var PackageZipper = /* @__PURE__ */ createStrokeIcon("package-zipper", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.62 1.53L13.38 1.53A1.09 1.09 0 0 1 14.47 2.62L14.47 13.38A1.09 1.09 0 0 1 13.38 14.47L2.62 14.47A1.09 1.09 0 0 1 1.53 13.38L1.53 2.62A1.09 1.09 0 0 1 2.62 1.53Z"/> <path d="M8 1.53L8 3.9"/> <path d="M5.72 4.99L10.28 4.99"/> <path d="M8 6.07L8 7.42"/> <path d="M5.72 8.51L10.28 8.51"/> <path d="M8 9.59L8 11.03"/> </g>');
var Package = /* @__PURE__ */ createStrokeIcon("package", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8.47 1.04L13.79 4.11A0.95 0.95 0 0 1 14.27 4.93V11.07A0.95 0.95 0 0 1 13.79 11.89L8.47 14.96A0.95 0.95 0 0 1 7.53 14.96L2.21 11.89A0.95 0.95 0 0 1 1.73 11.07V4.93A0.95 0.95 0 0 1 2.21 4.11L7.53 1.04A0.95 0.95 0 0 1 8.47 1.04Z"/> <path d="M8 15.09V8L1.86 4.46M8 8L14.14 4.46"/> <path d="M11.14 2.58L4.86 6.18V9.49"/> </g>');
var PaintRoller = /* @__PURE__ */ createStrokeIcon("paint-roller", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.07 1.49L10.93 1.49A0.58 0.58 0 0 1 11.51 2.07L11.51 4.41A0.58 0.58 0 0 1 10.93 4.99L2.07 4.99A0.58 0.58 0 0 1 1.49 4.41L1.49 2.07A0.58 0.58 0 0 1 2.07 1.49Z"/> <path d="M12.11 3.21L13.98 3.21A0.53 0.53 0 0 1 14.51 3.73L14.51 6.42Q14.51 7.49 13.66 7.79L8.75 9.29Q8 9.59 8 10.39L8 15.03"/> </g>');
var Palette = /* @__PURE__ */ createStrokeIcon("palette", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 15.01A7.01 7.01 0 1 1 14.59 10.4L10.49 10.53A0.99 0.99 0 0 0 9.49 11.52L9.49 14.09Q9.49 15.01 8.35 15.01"/> <circle cx="4.96" cy="9.74" r="1.01" fill="currentColor" stroke="none"/> <circle cx="4.96" cy="6.26" r="1.01" fill="currentColor" stroke="none"/> <circle cx="11.04" cy="6.26" r="1.01" fill="currentColor" stroke="none"/> <circle cx="8" cy="4.51" r="1.01" fill="currentColor" stroke="none"/> </g>');
var Paperclip = /* @__PURE__ */ createStrokeIcon("paperclip", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M3.01 5.44L3.01 10.03A4.99 4.99 0 0 0 12.99 10.03L12.99 4.32A3.33 3.33 0 0 0 6.32 4.32L6.32 9.84A1.68 1.68 0 0 0 9.68 9.84L9.68 5.44"/> </g>');
var Paperplane = /* @__PURE__ */ createStrokeIcon("paperplane", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.26 3.01H14.51A0.23 0.23 0 0 1 14.71 3.36L8.06 14.84A0.23 0.23 0 0 1 7.63 14.72V7.21L1.15 3.44A0.23 0.23 0 0 1 1.26 3.01Z"/> <path d="M7.63 7.21L14.6 3.19"/> </g>');
var Paragraph = /* @__PURE__ */ createStrokeIcon("paragraph", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.49 2.51L14.51 2.51"/> <path d="M1.49 6.16L9.55 6.16"/> <path d="M1.49 9.84L14.51 9.84"/> <path d="M1.49 13.49L9.55 13.49"/> </g>');
var Pass = /* @__PURE__ */ createStrokeIcon("pass", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.97 8.3L7.29 10.41L11.55 6.21"/> <circle cx="8" cy="8" r="7.01"/> </g>');
var PauseCircle = /* @__PURE__ */ createStrokeIcon("pause-circle", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M6.24 5.72L6.24 10.28"/> <path d="M9.76 5.72L9.76 10.28"/> <circle cx="8" cy="8" r="7.01"/> </g>');
var Pause = /* @__PURE__ */ createStrokeIcon("pause", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.51 2L4.51 14"/> <path d="M11.49 2L11.49 14"/> </g>');
var Paw = /* @__PURE__ */ createStrokeIcon("paw", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 8.24Q9.6 8.24 11.47 9.52Q13.07 10.61 13.6 12.05L13.6 13.46A1.17 1.17 0 0 1 11.89 14.51L8 12.51L4.11 14.51A1.17 1.17 0 0 1 2.4 13.46L2.4 12.05Q2.93 10.61 4.53 9.52Q6.4 8.24 8 8.24Z"/> <circle cx="2.75" cy="5.25" r="1.76"/> <circle cx="13.25" cy="5.25" r="1.76"/> <circle cx="8" cy="3.01" r="1.75"/> </g>');
var PenNib = /* @__PURE__ */ createStrokeIcon("pen-nib", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M10.99 1.6L14.4 5.01L12.48 6.93L12.48 9.49Q12.37 11.47 11.04 12.53Q10.13 13.23 8.96 13.44L1.6 14.45L2.51 7.04Q2.93 5.33 4.27 4.27Q5.33 3.52 6.51 3.49L9.07 3.49Z"/> <path d="M1.87 14.19L6.13 9.92"/> <circle cx="7.36" cy="8.64" r="1.39"/> </g>');
var PencilSquare = /* @__PURE__ */ createStrokeIcon("pencil-square", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M7.04 1.49L2.93 1.49A1.44 1.44 0 0 0 1.49 2.93L1.49 13.07A1.44 1.44 0 0 0 2.93 14.51L13.07 14.51A1.44 1.44 0 0 0 14.51 13.07L14.51 8.96"/> <path d="M5.49 10.51L5.49 7.75L11.74 1.5A0.72 0.72 0 0 1 12.76 1.5L14.51 3.26A0.72 0.72 0 0 1 14.51 4.28L8.28 10.51Z"/> <path d="M9.87 3.37L12.65 6.14"/> </g>');
var Pentagon = /* @__PURE__ */ createStrokeIcon("pentagon", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 0.59L15.08 5.7L12.29 14.03L3.71 14.03L0.92 5.7Z"/> </g>');
var People3 = /* @__PURE__ */ createStrokeIcon("people-3", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <circle cx="8" cy="5.49" r="2"/> <path d="M4 3.49A2 2 0 0 0 4 7.49M12 3.49A2 2 0 0 1 12 7.49"/> <path d="M5.49 12.48V11.02A1.02 1.02 0 0 1 6.51 10H9.49A1.02 1.02 0 0 1 10.51 11.02V12.48"/> <path d="M0.75 12.48V11.5A1.5 1.5 0 0 1 2.25 10H2.99M15.25 12.48V11.5A1.5 1.5 0 0 0 13.75 10H13.01"/> </g>');
var Percent = /* @__PURE__ */ createStrokeIcon("percent", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M3.97 14.01L12.03 1.99"/> <path d="M1.45 4.24A2.28 2.79 0 0 1 6.01 4.24A2.28 2.79 0 1 1 1.45 4.24Z"/> <path d="M9.99 11.76A2.28 2.79 0 0 1 14.55 11.76A2.28 2.79 0 0 1 9.99 11.76Z"/> </g>');
var PersonChatBubble = /* @__PURE__ */ createStrokeIcon("person-chat-bubble", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.49 11.03L6.51 11.03Q8 11.13 8 12.52L8 14.51"/> <path d="M8 8L8 4.48A3.52 3.52 0 1 1 11.52 8Z"/> <circle cx="3.49" cy="6.51" r="2.03"/> </g>');
var PersonPlus = /* @__PURE__ */ createStrokeIcon("person-plus", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.49 14.51L1.49 11.95A1.44 1.44 0 0 1 2.93 10.51L6.56 10.51"/> <path d="M12.51 9.52L12.51 14.48"/> <path d="M10.03 12L14.99 12"/> <circle cx="8" cy="4.4" r="3.12"/> </g>');
var Person = /* @__PURE__ */ createStrokeIcon("person", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.49 14.51L1.49 11.92A1.41 1.41 0 0 1 2.91 10.51L13.09 10.51A1.41 1.41 0 0 1 14.51 11.92L14.51 14.51"/> <circle cx="8" cy="4.4" r="3.12"/> </g>');
var Piano = /* @__PURE__ */ createStrokeIcon("piano", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2 2.51L14 2.51A1.01 1.01 0 0 1 15.01 3.52L15.01 12.48A1.01 1.01 0 0 1 14 13.49L2 13.49A1.01 1.01 0 0 1 0.99 12.48L0.99 3.52A1.01 1.01 0 0 1 2 2.51Z"/> <path d="M3.79 3.15L3.79 7.99"/> <path d="M6.61 3.15L6.61 7.99"/> <path d="M9.41 3.15L9.41 7.99"/> <path d="M12.21 3.15L12.21 7.99"/> <path d="M5.25 7.99L5.25 12.85"/> <path d="M10.75 7.99L10.75 12.85"/> </g>');
var Pilcrow = /* @__PURE__ */ createStrokeIcon("pilcrow", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M5.2 1.49A3.75 3.75 0 0 0 5.2 8.99"/> <path d="M5.2 1.49L14.51 1.49"/> <path d="M5.2 8.99L8.53 8.99"/> <path d="M8.53 1.49L8.53 14.51"/> <path d="M12.05 1.49L12.05 14.51"/> </g>');
var PinSlash = /* @__PURE__ */ createStrokeIcon("pin-slash", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M6.5 5.5L10.49 1.51L14.49 5.5L10.49 9.49"/> <path d="M6.35 5.35L3.45 5.91A0.25 0.25 0 0 0 3.32 6.33L9.67 12.68A0.25 0.25 0 0 0 10.09 12.55L10.65 9.65"/> <path d="M6.5 9.5L1.49 14.51"/> <path d="M2 1L15 14"/> </g>');
var Pin = /* @__PURE__ */ createStrokeIcon("pin", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M10.49 1.51L14.49 5.5L10.72 9.27L10.09 12.55A0.25 0.25 0 0 1 9.67 12.68L3.32 6.33A0.25 0.25 0 0 1 3.45 5.91L6.72 5.28Z"/> <path d="M6.5 9.5L1.49 14.51"/> </g>');
var Pipe = /* @__PURE__ */ createStrokeIcon("pipe", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M10.88 2L8 2A6 6 0 0 0 2 8L2 10.88"/> <path d="M10.88 7.01L8.27 7.01A1.25 1.25 0 0 0 7.01 8.27L7.01 10.88"/> <path d="M11.49 0.72L11.49 8.27"/> <path d="M11.63 2L14.51 2"/> <path d="M11.63 7.01L14.51 7.01"/> <path d="M0.72 11.49L8.27 11.49"/> <path d="M2 11.63L2 14.51"/> <path d="M6.99 11.63L6.99 14.51"/> </g>');
var Plan = /* @__PURE__ */ createStrokeIcon("plan", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M7.51 3L3.96 3A2.5 2.5 0 0 0 3.96 8L12.04 8A2.5 2.5 0 0 1 12.04 13L8.97 13"/> <path d="M9.99 1.25L13.53 4.77"/> <path d="M13.53 1.25L9.99 4.77"/> <circle cx="4" cy="13.01" r="2.01"/> </g>');
var Plane = /* @__PURE__ */ createStrokeIcon("plane", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M14.51 1.49L4.5 11.5"/> <path d="M1.47 4.03L10.53 5.52"/> <path d="M12 14.53L10.53 5.52"/> <path d="M1.47 11.01L4.5 11.5"/> <path d="M5.01 14.51L4.5 11.5"/> </g>');
var PlayBug = /* @__PURE__ */ createStrokeIcon("play-bug", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M3.63 5.49V2.02A0.96 0.96 0 0 1 5.07 1.19L14.56 6.67A0.96 0.96 0 0 1 14.56 8.33L10.51 10.67"/> <path d="M2 11.5A2 2 0 0 1 6 11.5V12.5A2 2 0 0 1 2 12.5Z"/> <path d="M0.7 12H2M7.3 12H6"/> <path d="M1 9L2.36 10.36M7 9L5.64 10.36M1 15L2.36 13.64M7 15L5.64 13.64"/> </g>');
var PlayCircle = /* @__PURE__ */ createStrokeIcon("play-circle", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <circle cx="8" cy="8" r="7.01"/> <path d="M6.74 4.96L11.26 7.58A0.49 0.49 0 0 1 11.26 8.42L6.74 11.04A0.49 0.49 0 0 1 6 10.61L6 5.39A0.49 0.49 0 0 1 6.74 4.96Z"/> </g>');
var PlaySlow = /* @__PURE__ */ createStrokeIcon("play-slow", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M0.99 2.96L15.28 8L0.99 13.04Z"/> </g>');
var PlaySuperFast = /* @__PURE__ */ createStrokeIcon("play-super-fast", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M0.99 2.93L6 8L0.99 13.07Z"/> <path d="M6.48 3.49L10.56 8L6.48 12.51"/> <path d="M10.96 3.49L15.04 8L10.96 12.51"/> </g>');
var Play = /* @__PURE__ */ createStrokeIcon("play", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M3.39 2.56A0.98 0.98 0 0 1 4.86 1.71L14.28 7.15A0.98 0.98 0 0 1 14.28 8.85L4.86 14.29A0.98 0.98 0 0 1 3.39 13.44Z"/> </g>');
var PlaybackLoop = /* @__PURE__ */ createStrokeIcon("playback-loop", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M3.52 12.51A2.03 2.03 0 0 1 1.49 10.48V3.52A2.03 2.03 0 0 1 3.52 1.49H12.48A2.03 2.03 0 0 1 14.51 3.52V10.48A2.03 2.03 0 0 1 12.48 12.51H6.99"/> <path d="M9.49 10L6.99 12.51L9.49 15"/> </g>');
var PlaysBug = /* @__PURE__ */ createStrokeIcon("plays-bug", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M3.01 5.49V1.67A0.7 0.7 0 0 1 4.11 1.09L10.11 5.16A0.7 0.7 0 0 1 10.11 6.32L8.78 7.23"/> <path d="M9.5 1.01L14.81 5.19A0.7 0.7 0 0 1 14.81 6.29L10 10.07"/> <path d="M2 11.5A2 2 0 0 1 6 11.5V12.5A2 2 0 0 1 2 12.5Z"/> <path d="M0.7 12H2M7.3 12H6"/> <path d="M1 9L2.36 10.36M6.51 9.49L5.64 10.36M1 15L2.36 13.64M7 15L5.64 13.64"/> </g>');
var PlugSlash = /* @__PURE__ */ createStrokeIcon("plug-slash", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M3.49 4.51L12.51 4.51L12.51 8Q12.51 9.87 10.93 10.93Q9.6 11.57 8 11.57Q6.4 11.57 5.07 10.93Q3.49 9.87 3.49 8Z"/> <path d="M5.76 0.96L5.76 4.4"/> <path d="M10.24 0.96L10.24 4.4"/> <path d="M8 11.63L8 15.04"/> <path d="M0.99 0.99L15.01 15.01"/> </g>');
var Plug = /* @__PURE__ */ createStrokeIcon("plug", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M3.49 4.51L12.51 4.51L12.51 8Q12.51 9.87 10.93 10.93Q9.6 11.57 8 11.57Q6.4 11.57 5.07 10.93Q3.49 9.87 3.49 8Z"/> <path d="M5.76 0.96L5.76 4.4"/> <path d="M10.24 0.96L10.24 4.4"/> <path d="M8 11.63L8 15.04"/> </g>');
var PlusCircle = /* @__PURE__ */ createStrokeIcon("plus-circle", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 4.97L8 11.03"/> <path d="M4.97 8L11.03 8"/> <circle cx="8" cy="8" r="7.01"/> </g>');
var PlusMinus = /* @__PURE__ */ createStrokeIcon("plus-minus", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 1.48L8 10.52"/> <path d="M3.48 6L12.52 6"/> <path d="M3.48 14L12.52 14"/> </g>');
var Plus = /* @__PURE__ */ createStrokeIcon("plus", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 1.99L8 14.01"/> <path d="M1.99 8L14.01 8"/> </g>');
var PointerArrow = /* @__PURE__ */ createStrokeIcon("pointer-arrow", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M14.93 3.01L1.18 3.01L7.86 14.8"/> <path d="M14.89 3.47L8.37 7.17L8.37 14.91"/> </g>');
var Pug = /* @__PURE__ */ createStrokeIcon("pug", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M0.75 2.24L5.97 1.76L10.03 1.76L15.25 2.24L14.51 7.15L14.51 8.27A6.51 6.51 0 0 1 1.49 8.27L1.49 7.15Z"/> <path d="M5.81 2.03L1.65 6.83"/> <path d="M10.19 2.03L14.35 6.83"/> <path d="M8 6.48L8 8L11.17 11.2"/> <path d="M8 8L4.83 11.2"/> <circle cx="4.27" cy="7.73" r="0.75" fill="currentColor" stroke="none"/> <circle cx="11.73" cy="7.73" r="0.75" fill="currentColor" stroke="none"/> </g>');
var Pulse = /* @__PURE__ */ createStrokeIcon("pulse", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.01 8L3.89 8L6.4 13.76L9.55 2.03L11.89 8L14.99 8"/> </g>');
var PuzzlePiece = /* @__PURE__ */ createStrokeIcon("puzzle-piece", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.25 4L6.44 4A2 2 0 1 1 9.56 4L13.75 4A0.25 0.25 0 0 1 14 4.25L14 7.93A2 2 0 1 0 14 11.05L14 14.76A0.25 0.25 0 0 1 13.75 15.01L2.25 15.01A0.25 0.25 0 0 1 2 14.76L2 4.25A0.25 0.25 0 0 1 2.25 4Z"/> </g>');
var QuestionCircle = /* @__PURE__ */ createStrokeIcon("question-circle", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <circle cx="8" cy="8" r="7.01"/> <path d="M6.25 5.28A1.77 1.77 0 0 1 7.84 4.24H8.48A1.75 1.75 0 0 1 8.48 7.75H8.26A0.24 0.24 0 0 0 8.02 7.99V8.75"/> <circle cx="8" cy="11.25" r="1.01" fill="currentColor" stroke="none"/> </g>');
var Question = /* @__PURE__ */ createStrokeIcon("question", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.49 4A4.02 4.02 0 0 1 8.21 1.49H9.17A3.36 3.36 0 0 1 9.96 8.12L8.76 8.41A0.99 0.99 0 0 0 8 9.37V10.51"/> <circle cx="8" cy="14" r="1.01" fill="currentColor" stroke="none"/> </g>');
var Quote = /* @__PURE__ */ createStrokeIcon("quote", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <circle cx="3.85" cy="11.81" r="2.6" fill="currentColor" stroke="none"/> <path d="M2.99 10.36A7.02 7.02 0 0 1 6.39 3.33L5.87 2.41A8.4 8.4 0 0 0 2.48 13.06"/> <circle cx="10.84" cy="11.81" r="2.6" fill="currentColor" stroke="none"/> <path d="M9.98 10.36A7.02 7.02 0 0 1 13.38 3.33L12.86 2.41A8.4 8.4 0 0 0 9.47 13.06"/> </g>');
var Radar = /* @__PURE__ */ createStrokeIcon("radar", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M15 8.37A7.01 7.01 0 1 1 12.96 3.04"/> <path d="M11.06 9.73A3.52 3.52 0 1 1 10.12 5.19"/> <path d="M8 8L12.96 3.04"/> </g>');
var RadioTower = /* @__PURE__ */ createStrokeIcon("radio-tower", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.48 14.99L8 6L11.52 14.99"/> <path d="M6.05 10.99L9.95 10.99"/> <path d="M5.06 13.49L10.94 13.49"/> <path d="M2.77 1.73A5.98 5.98 0 0 0 2.77 10.27"/> <path d="M13.23 1.73A5.98 5.98 0 0 1 13.23 10.27"/> <path d="M4.9 3.87A2.96 2.96 0 0 0 4.41 7.5"/> <path d="M11.1 3.87A2.96 2.96 0 0 1 11.59 7.5"/> </g>');
var RectMagnifyingGlass = /* @__PURE__ */ createStrokeIcon("rect-magnifying-glass", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M10.99 1.49L2.13 1.49A0.64 0.64 0 0 0 1.49 2.13L1.49 13.87A0.64 0.64 0 0 0 2.13 14.51L10.99 14.51"/> <path d="M12.27 10.29L14.99 13.01"/> <circle cx="10" cy="8" r="3.01"/> </g>');
var Regex = /* @__PURE__ */ createStrokeIcon("regex", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.49 11.52L4.48 11.52L4.48 14.51L1.49 14.51Z"/> <path d="M10.03 5.07L10.03 1.49"/> <path d="M10.75 5.63L14.51 4.69"/> <path d="M10.46 6.42L12.8 9.71"/> <path d="M9.59 6.42L7.25 9.71"/> <path d="M9.3 5.63L5.55 4.69"/> </g>');
var RemoteControl = /* @__PURE__ */ createStrokeIcon("remote-control", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.2 5.45A6 6 0 0 1 13.8 5.45"/> <path d="M5.37 5.48A3.09 3.09 0 0 1 10.63 5.48"/> <path d="M6.77 8H9.23A0.77 0.77 0 0 1 10 8.77V14.24A0.77 0.77 0 0 1 9.23 15.01H6.77A0.77 0.77 0 0 1 6 14.24V8.77A0.77 0.77 0 0 1 6.77 8Z"/> </g>');
var Return = /* @__PURE__ */ createStrokeIcon("return", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M15.01 2.45L15.01 8.53Q14.93 9.49 13.97 9.49L2.45 9.49"/> <path d="M5.01 5.47L0.93 9.49L5.01 13.52"/> </g>');
var Review = /* @__PURE__ */ createStrokeIcon("review", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 0.99A7.01 7.01 0 0 1 8 15.01"/> <path d="M5.21 14.44A7.01 7.01 0 0 1 3.64 13.5"/> <path d="M1.83 11.34A7.01 7.01 0 0 1 1.18 9.63"/> <path d="M1.18 6.37A7.01 7.01 0 0 1 1.83 4.66"/> <path d="M3.64 2.5A7.01 7.01 0 0 1 5.21 1.56"/> <path d="M4.77 8.16L7.07 10.11A0.27 0.27 0 0 0 7.43 10.1L11.49 6.24"/> </g>');
var Robot = /* @__PURE__ */ createStrokeIcon("robot", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.99 4.99H13.01A1.5 1.5 0 0 1 14.51 6.49V13.01A1.5 1.5 0 0 1 13.01 14.51H2.99A1.5 1.5 0 0 1 1.49 13.01V6.49A1.5 1.5 0 0 1 2.99 4.99Z"/> <path d="M8 1.26V4.99"/> <path d="M6 8.74V10.75"/> <path d="M10 8.74V10.75"/> </g>');
var Rocket = /* @__PURE__ */ createStrokeIcon("rocket", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M12.91 1.49H14.51V3.09A7.02 7.02 0 0 1 12.45 8.05L8 12.51L3.49 8L7.95 3.55A7.02 7.02 0 0 1 12.91 1.49Z"/> <path d="M1.49 4.51H6.98"/> <path d="M11.49 9.02V14.51"/> <path d="M5.01 13.49L3.52 14.99"/> <path d="M2.51 10.99L0.99 12.51"/> <circle cx="10.51" cy="5.49" r="1.01" fill="currentColor" stroke="none"/> </g>');
var RockingChair = /* @__PURE__ */ createStrokeIcon("rocking-chair", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.48 1.5L3.4 7.26A0.85 0.85 0 0 0 4.24 7.98H12.51"/> <path d="M1.49 11A7.66 7.66 0 0 0 14.51 11"/> <path d="M6.51 7.98L4 13.49M9.49 7.98L12 13.49"/> </g>');
var Rss = /* @__PURE__ */ createStrokeIcon("rss", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.49 9.49A5.01 5.01 0 0 1 6.51 14.51"/> <path d="M1.49 5.49A9.01 9.01 0 0 1 10.51 14.51"/> <path d="M1.49 1.48A13.03 13.03 0 0 1 14.52 14.51"/> <circle cx="2" cy="14" r="1" fill="currentColor" stroke="none"/> </g>');
var Ruler = /* @__PURE__ */ createStrokeIcon("ruler", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M10.56 0.91L15.09 5.44L5.44 15.09L0.91 10.56Z"/> <path d="M6 10.75L7.25 12"/> <path d="M8.37 8.37L9.63 9.63"/> <path d="M10.75 6L12 7.25"/> </g>');
var Satellite = /* @__PURE__ */ createStrokeIcon("satellite", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M10.51 5.49L1.49 14.51"/> <path d="M12.51 14.51L14.45 6.4"/> <path d="M1.47 3.49L9.57 1.57"/> <circle cx="10.51" cy="5.49" r="4"/> </g>');
var Scales = /* @__PURE__ */ createStrokeIcon("scales", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.99 2L13.01 2"/> <path d="M8 2L8 14"/> <path d="M4 14L12 14"/> <path d="M2.99 1.95L0.75 9.5"/> <path d="M2.99 1.95L5.28 9.5"/> <path d="M0.75 9.5A5.29 5.29 0 0 0 5.28 9.5"/> <path d="M13.01 1.95L15.25 9.5"/> <path d="M13.01 1.95L10.72 9.5"/> <path d="M15.25 9.5A5.29 5.29 0 0 1 10.72 9.5"/> </g>');
var Seal = /* @__PURE__ */ createStrokeIcon("seal", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8.71 1.06L10.28 2.63H12.37A1 1 0 0 1 13.37 3.63V5.72L14.94 7.29A1 1 0 0 1 14.94 8.71L13.37 10.28V12.37A1 1 0 0 1 12.37 13.37H10.28L8.71 14.94A1 1 0 0 1 7.29 14.94L5.72 13.37H3.63A1 1 0 0 1 2.63 12.37V10.28L1.06 8.71A1 1 0 0 1 1.06 7.29L2.63 5.72V3.63A1 1 0 0 1 3.63 2.63H5.72L7.29 1.06A1 1 0 0 1 8.71 1.06Z"/> </g>');
var Server = /* @__PURE__ */ createStrokeIcon("server", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.96 4.51L14.04 4.51A0.97 0.97 0 0 1 15.01 5.48L15.01 10.52A0.97 0.97 0 0 1 14.04 11.49L1.96 11.49A0.97 0.97 0 0 1 0.99 10.52L0.99 5.48A0.97 0.97 0 0 1 1.96 4.51Z"/> <circle cx="9.36" cy="8" r="0.88" fill="currentColor" stroke="none"/> <circle cx="11.87" cy="8" r="0.88" fill="currentColor" stroke="none"/> </g>');
var Servers = /* @__PURE__ */ createStrokeIcon("servers", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.27 1.49L13.73 1.49A0.77 0.77 0 0 1 14.51 2.27L14.51 13.73A0.77 0.77 0 0 1 13.73 14.51L2.27 14.51A0.77 0.77 0 0 1 1.49 13.73L1.49 2.27A0.77 0.77 0 0 1 2.27 1.49Z"/> <path d="M1.49 8L14.51 8"/> <circle cx="8.88" cy="11.25" r="0.88" fill="currentColor" stroke="none"/> <circle cx="11.39" cy="11.25" r="0.88" fill="currentColor" stroke="none"/> <circle cx="8.88" cy="4.75" r="0.88" fill="currentColor" stroke="none"/> <circle cx="11.39" cy="4.75" r="0.88" fill="currentColor" stroke="none"/> </g>');
var ShapesSquareCircle = /* @__PURE__ */ createStrokeIcon("shapes-square-circle", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.49 6.02L10.04 6.02L10.04 14.51L1.49 14.51Z"/> <circle cx="10.01" cy="5.99" r="5.01"/> </g>');
var Share = /* @__PURE__ */ createStrokeIcon("share", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.53 3.49L2.93 3.49A1.44 1.44 0 0 0 1.49 4.93L1.49 13.07A1.44 1.44 0 0 0 2.93 14.51L11.07 14.51A1.44 1.44 0 0 0 12.51 13.07L12.51 12.51"/> <path d="M10.51 0.96L15.04 5.49L10.51 10.03L10.51 7.47Q7.04 7.47 5.47 10.05Q5.47 8.16 6.05 6.91Q7.36 4.24 10.51 3.6Z"/> </g>');
var ShieldCheck = /* @__PURE__ */ createStrokeIcon("shield-check", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 0.99Q8.8 2.13 9.87 2.61Q10.93 3.01 12.16 3.01L14.03 3.01L13.71 9.07Q13.55 10.45 12.8 11.57Q12.16 12.53 11.04 13.23L8 15.01L4.96 13.23Q3.84 12.53 3.2 11.57Q2.45 10.45 2.29 9.07L1.97 3.01L3.84 3.01Q5.07 3.01 6.13 2.61Q7.2 2.13 8 0.99Z"/> <path d="M5.97 8L7.63 9.39L10.53 6.48"/> </g>');
var ShieldQuestion = /* @__PURE__ */ createStrokeIcon("shield-question", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 0.99Q8.8 2.13 9.87 2.61Q10.93 3.01 12.16 3.01L14.03 3.01L13.71 9.07Q13.55 10.45 12.8 11.57Q12.16 12.53 11.04 13.23L8 15.01L4.96 13.23Q3.84 12.53 3.2 11.57Q2.45 10.45 2.29 9.07L1.97 3.01L3.84 3.01Q5.07 3.01 6.13 2.61Q7.2 2.13 8 0.99Z"/> <path d="M6.25 6.03A1.4 1.4 0 0 1 7.52 5.26H8.11A1.35 1.35 0 0 1 8.11 7.98A0.16 0.16 0 0 0 7.95 8.14V8.75"/> <circle cx="8" cy="11.01" r="0.87" fill="currentColor" stroke="none"/> </g>');
var ShieldX = /* @__PURE__ */ createStrokeIcon("shield-x", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 0.99Q8.8 2.13 9.87 2.61Q10.93 3.01 12.16 3.01L14.03 3.01L13.71 9.07Q13.55 10.45 12.8 11.57Q12.16 12.53 11.04 13.23L8 15.01L4.96 13.23Q3.84 12.53 3.2 11.57Q2.45 10.45 2.29 9.07L1.97 3.01L3.84 3.01Q5.07 3.01 6.13 2.61Q7.2 2.13 8 0.99Z"/> <path d="M6.21 6.21L9.79 9.79"/> <path d="M9.79 6.21L6.21 9.79"/> </g>');
var Shield = /* @__PURE__ */ createStrokeIcon("shield", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 0.99Q8.8 2.13 9.87 2.61Q10.93 3.01 12.16 3.01L14.03 3.01L13.71 9.07Q13.55 10.45 12.8 11.57Q12.16 12.53 11.04 13.23L8 15.01L4.96 13.23Q3.84 12.53 3.2 11.57Q2.45 10.45 2.29 9.07L1.97 3.01L3.84 3.01Q5.07 3.01 6.13 2.61Q7.2 2.13 8 0.99Z"/> </g>');
var ShoeFast = /* @__PURE__ */ createStrokeIcon("shoe-fast", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.44 1.49L12.53 1.49L9.98 7.49L13.41 7.49A1.49 1.49 0 0 1 14.82 9.49L13.03 14.51L1.44 14.51L4.51 7.49"/> <path d="M2.76 11.49L14.11 11.49"/> <path d="M2.45 4.51L7.04 4.51"/> </g>');
var ShoppingBag = /* @__PURE__ */ createStrokeIcon("shopping-bag", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.13 4.99L13.87 4.99A0.64 0.64 0 0 1 14.51 5.63L14.51 13.87A0.64 0.64 0 0 1 13.87 14.51L2.13 14.51A0.64 0.64 0 0 1 1.49 13.87L1.49 5.63A0.64 0.64 0 0 1 2.13 4.99Z"/> <path d="M5.49 8.05L5.49 3.49A2.51 2.51 0 0 1 10.51 3.49L10.51 8.05"/> </g>');
var ShoppingBasket = /* @__PURE__ */ createStrokeIcon("shopping-basket", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M0.91 6.11L15.09 6.11"/> <path d="M3.2 14L12.8 14"/> <path d="M1.07 6.32L3.09 13.79"/> <path d="M14.93 6.32L12.91 13.79"/> <path d="M6.56 1.44L4.37 5.23"/> <path d="M9.44 1.44L11.63 5.23"/> </g>');
var Signal = /* @__PURE__ */ createStrokeIcon("signal", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 6.03V14.99"/> <path d="M2.77 1.74A6.04 6.04 0 0 0 2.77 10.26M13.23 1.74A6.04 6.04 0 0 1 13.23 10.26"/> <path d="M4.88 3.87A3.16 3.16 0 0 0 4.4 7.5M11.12 3.87A3.16 3.16 0 0 1 11.6 7.5"/> </g>');
var SlashCircle = /* @__PURE__ */ createStrokeIcon("slash-circle", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M3.52 3.52L12.48 12.48"/> <circle cx="8" cy="8" r="7.02"/> </g>');
var Sliders = /* @__PURE__ */ createStrokeIcon("sliders", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M6.56 11.51L14.03 11.51"/> <path d="M1.99 4.49L9.44 4.49"/> <circle cx="3.73" cy="11.51" r="2.28"/> <circle cx="12.27" cy="4.49" r="2.28"/> </g>');
var Smartwatch = /* @__PURE__ */ createStrokeIcon("smartwatch", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.51 3.25L11.49 3.25A1.52 1.52 0 0 1 13.01 4.77L13.01 11.23A1.52 1.52 0 0 1 11.49 12.75L4.51 12.75A1.52 1.52 0 0 1 2.99 11.23L2.99 4.77A1.52 1.52 0 0 1 4.51 3.25Z"/> <path d="M5 0.77L11 0.77L11.53 3.28L4.47 3.28Z"/> <path d="M5 15.23L11 15.23L11.53 12.72L4.47 12.72Z"/> <path d="M8 5.71L8 8L5.71 8"/> </g>');
var SmileyHappySquare = /* @__PURE__ */ createStrokeIcon("smiley-happy-square", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.4 1.49L13.6 1.49A0.91 0.91 0 0 1 14.51 2.4L14.51 13.6A0.91 0.91 0 0 1 13.6 14.51L2.4 14.51A0.91 0.91 0 0 1 1.49 13.6L1.49 2.4A0.91 0.91 0 0 1 2.4 1.49Z"/> <path d="M4.38 8.66A3.73 3.73 0 0 0 11.62 8.66"/> <path d="M6.24 5.01L6.24 7.25"/> <path d="M9.76 5.01L9.76 7.25"/> </g>');
var SmileyHappy = /* @__PURE__ */ createStrokeIcon("smiley-happy", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M6.24 5.23L6.24 7.52"/> <path d="M9.76 5.23L9.76 7.52"/> <path d="M4.29 8.86A3.79 3.79 0 0 0 11.71 8.86"/> <circle cx="8" cy="8" r="7.01"/> </g>');
var SmileyNeutral = /* @__PURE__ */ createStrokeIcon("smiley-neutral", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M6.24 5.23L6.24 7.52"/> <path d="M9.76 5.23L9.76 7.52"/> <path d="M5.49 10.77L10.51 10.77"/> <circle cx="8" cy="8" r="7.01"/> </g>');
var SmileyPlus = /* @__PURE__ */ createStrokeIcon("smiley-plus", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M15.01 8A7.01 7.01 0 1 0 8 15.01"/> <path d="M4.38 8.98A3.75 3.75 0 0 0 7.17 11.66"/> <path d="M6.24 5.24V7.51M9.76 5.24V7.51"/> <path d="M12.5 10V15M10.01 12.5H15"/> </g>');
var SmileySad = /* @__PURE__ */ createStrokeIcon("smiley-sad", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M6.24 5.23L6.24 7.52"/> <path d="M9.76 5.23L9.76 7.52"/> <path d="M4.83 11.33A4.4 4.4 0 0 1 11.17 11.33"/> <circle cx="8" cy="8" r="7.01"/> </g>');
var Snowflake = /* @__PURE__ */ createStrokeIcon("snowflake", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 3L8 13M12.33 5.5L3.67 10.5M12.33 10.5L3.67 5.5"/> <path d="M5.98 1L8 3L10.02 1M13.06 2.75L12.33 5.5L15.07 6.24M15.07 9.76L12.33 10.5L13.06 13.25M10.02 15L8 13L5.98 15M2.94 13.25L3.67 10.5L0.93 9.76M0.93 6.24L3.67 5.5L2.94 2.75"/> </g>');
var SoccerBall = /* @__PURE__ */ createStrokeIcon("soccer-ball", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 4.76L11.08 6.99L9.9 10.62L6.1 10.62L4.92 6.99Z"/> <path d="M8 4.74L8 0.97"/> <path d="M11.09 6.99L14.68 5.83"/> <path d="M9.91 10.63L12.13 13.68"/> <path d="M6.09 10.63L3.87 13.68"/> <path d="M4.91 6.99L1.32 5.83"/> <circle cx="8" cy="8" r="7.02"/> </g>');
var SortAscending = /* @__PURE__ */ createStrokeIcon("sort-ascending", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.49 3.01L12.52 3.01"/> <path d="M1.49 8L6.57 8"/> <path d="M1.49 12.99L3.03 12.99"/> <path d="M12 7.01L12 13.97"/> <path d="M8.99 11.49L12 14.48L15.01 11.49"/> </g>');
var SortDescending = /* @__PURE__ */ createStrokeIcon("sort-descending", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.49 12.99L12.52 12.99"/> <path d="M1.49 8L6.57 8"/> <path d="M1.49 3.01L3.03 3.01"/> <path d="M12 2.03L12 8.99"/> <path d="M8.99 4.51L12 1.52L15.01 4.51"/> </g>');
var SpeakerHifi = /* @__PURE__ */ createStrokeIcon("speaker-hifi", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M3.81 0.99L12.19 0.99A1.31 1.31 0 0 1 13.49 2.29L13.49 13.71A1.31 1.31 0 0 1 12.19 15.01L3.81 15.01A1.31 1.31 0 0 1 2.51 13.71L2.51 2.29A1.31 1.31 0 0 1 3.81 0.99Z"/> <circle cx="8" cy="10" r="2.03"/> <circle cx="8" cy="4.75" r="1.04" fill="currentColor" stroke="none"/> </g>');
var Spinner = /* @__PURE__ */ createStrokeIcon("spinner", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 0.97L8 4.04"/> <path d="M8 11.96L8 15.03"/> <path d="M0.97 8L4.04 8"/> <path d="M11.96 8L15.03 8"/> <path d="M5.18 5.18L3.03 3.03"/> <path d="M5.18 10.82L3.03 12.97"/> <path d="M10.82 5.18L12.97 3.03"/> <path d="M10.82 10.82L12.97 12.97"/> </g>');
var Split = /* @__PURE__ */ createStrokeIcon("split", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.48 1.49L1.49 1.49L1.49 4.48"/> <path d="M11.52 1.49L14.51 1.49L14.51 4.48"/> <path d="M2.48 2.56L6 6.29Q7.36 7.89 7.92 10.11L7.92 11.07"/> <path d="M13.52 2.56L10 6.29Q8.64 7.89 8.08 10.11L8.08 11.07"/> <path d="M8 11.31L8 14.51"/> </g>');
var Sprint = /* @__PURE__ */ createStrokeIcon("sprint", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.98 6.5L6.48 4.51L10.53 4.51L7.32 8.5L10.98 9.98L7.49 14.03"/> <path d="M10.53 4.51L11.48 7.49L14.03 7.49"/> <path d="M5.55 10.48L1.47 15.01"/> <path d="M0.99 1.49L8.53 1.49"/> <path d="M0.99 4.51L3.04 4.51"/> <circle cx="13.49" cy="2.51" r="1.52"/> </g>');
var SquareDashed = /* @__PURE__ */ createStrokeIcon("square-dashed", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.49 11.91L1.49 13.26A1.25 1.25 0 0 0 2.74 14.51L4.09 14.51"/> <path d="M4.09 1.49L2.74 1.49A1.25 1.25 0 0 0 1.49 2.74L1.49 4.09"/> <path d="M14.51 4.09L14.51 2.74A1.25 1.25 0 0 0 13.26 1.49L11.91 1.49"/> <path d="M11.91 14.51L13.26 14.51A1.25 1.25 0 0 0 14.51 13.26L14.51 11.91"/> <path d="M6.93 14.51L9.07 14.51"/> <path d="M6.93 1.49L9.07 1.49"/> <path d="M1.49 6.93L1.49 9.07"/> <path d="M14.51 6.93L14.51 9.07"/> </g>');
var SquareDot = /* @__PURE__ */ createStrokeIcon("square-dot", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M7.52 1.49L2.74 1.49A1.25 1.25 0 0 0 1.49 2.74L1.49 13.26A1.25 1.25 0 0 0 2.74 14.51L13.26 14.51A1.25 1.25 0 0 0 14.51 13.26L14.51 8.48"/> <circle cx="12.99" cy="3.01" r="2.02" fill="currentColor" stroke="none"/> </g>');
var Square = /* @__PURE__ */ createStrokeIcon("square", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.74 1.49L13.26 1.49A1.25 1.25 0 0 1 14.51 2.74L14.51 13.26A1.25 1.25 0 0 1 13.26 14.51L2.74 14.51A1.25 1.25 0 0 1 1.49 13.26L1.49 2.74A1.25 1.25 0 0 1 2.74 1.49Z"/> </g>');
var SquaresMinus = /* @__PURE__ */ createStrokeIcon("squares-minus", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.19 4.53L10.77 4.53A0.7 0.7 0 0 1 11.47 5.23L11.47 13.81A0.7 0.7 0 0 1 10.77 14.51L2.19 14.51A0.7 0.7 0 0 1 1.49 13.81L1.49 5.23A0.7 0.7 0 0 1 2.19 4.53Z"/> <path d="M5.49 1.49L13.64 1.49A0.87 0.87 0 0 1 14.51 2.36L14.51 10.51"/> <path d="M4.49 9.49L8.53 9.49"/> </g>');
var SquaresPlus = /* @__PURE__ */ createStrokeIcon("squares-plus", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.19 4.53L10.77 4.53A0.7 0.7 0 0 1 11.47 5.23L11.47 13.81A0.7 0.7 0 0 1 10.77 14.51L2.19 14.51A0.7 0.7 0 0 1 1.49 13.81L1.49 5.23A0.7 0.7 0 0 1 2.19 4.53Z"/> <path d="M5.49 1.49L13.64 1.49A0.87 0.87 0 0 1 14.51 2.36L14.51 10.51"/> <path d="M6.51 7.48L6.51 11.51"/> <path d="M4.49 9.49L8.52 9.49"/> </g>');
var SquaresX = /* @__PURE__ */ createStrokeIcon("squares-x", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.19 4.53L10.77 4.53A0.7 0.7 0 0 1 11.47 5.23L11.47 13.81A0.7 0.7 0 0 1 10.77 14.51L2.19 14.51A0.7 0.7 0 0 1 1.49 13.81L1.49 5.23A0.7 0.7 0 0 1 2.19 4.53Z"/> <path d="M5.49 1.49L13.64 1.49A0.87 0.87 0 0 1 14.51 2.36L14.51 10.51"/> <path d="M4.88 7.87L8.13 11.12"/> <path d="M8.13 7.87L4.88 11.12"/> </g>');
var Squares = /* @__PURE__ */ createStrokeIcon("squares", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.19 4.53L10.77 4.53A0.7 0.7 0 0 1 11.47 5.23L11.47 13.81A0.7 0.7 0 0 1 10.77 14.51L2.19 14.51A0.7 0.7 0 0 1 1.49 13.81L1.49 5.23A0.7 0.7 0 0 1 2.19 4.53Z"/> <path d="M5.49 1.49L13.64 1.49A0.87 0.87 0 0 1 14.51 2.36L14.51 10.51"/> </g>');
var StarFull = /* @__PURE__ */ createStrokeIcon("star-full", "0 0 16 16", "currentColor", '<path d="M7.2 2.08Q7.36 1.76 7.68 1.65Q8 1.55 8.32 1.65Q8.64 1.76 8.8 2.08L10.35 5.17L13.71 5.65Q14.08 5.71 14.29 6Q14.51 6.29 14.51 6.64Q14.51 6.99 14.24 7.2L11.79 9.6L12.37 13.01Q12.43 13.33 12.21 13.63Q12 13.92 11.68 14.03Q11.36 14.13 11.04 13.97L8 12.37L4.96 13.97Q4.64 14.13 4.32 14.03Q4 13.92 3.79 13.63Q3.57 13.33 3.63 13.01L4.21 9.6L1.76 7.2Q1.49 6.99 1.49 6.64Q1.49 6.29 1.71 6Q1.92 5.71 2.29 5.65L5.65 5.17Z"/>');
var Star = /* @__PURE__ */ createStrokeIcon("star", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8.46 1.31L10.23 5.21L14.43 5.65A0.51 0.51 0 0 1 14.72 6.54L11.59 9.4L12.44 13.59A0.51 0.51 0 0 1 11.68 14.14L8 12.01L4.32 14.14A0.51 0.51 0 0 1 3.56 13.59L4.41 9.4L1.28 6.54A0.51 0.51 0 0 1 1.57 5.65L5.77 5.21L7.54 1.31A0.51 0.51 0 0 1 8.46 1.31Z"/> </g>');
var StopCircle = /* @__PURE__ */ createStrokeIcon("stop-circle", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M5.79 5.47L10.21 5.47A0.32 0.32 0 0 1 10.53 5.79L10.53 10.21A0.32 0.32 0 0 1 10.21 10.53L5.79 10.53A0.32 0.32 0 0 1 5.47 10.21L5.47 5.79A0.32 0.32 0 0 1 5.79 5.47Z"/> <circle cx="8" cy="8" r="7.02"/> </g>');
var Stop = /* @__PURE__ */ createStrokeIcon("stop", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M3.21 2L12.79 2A1.21 1.21 0 0 1 14 3.21L14 12.79A1.21 1.21 0 0 1 12.79 14L3.21 14A1.21 1.21 0 0 1 2 12.79L2 3.21A1.21 1.21 0 0 1 3.21 2Z"/> </g>');
var Stopwatch = /* @__PURE__ */ createStrokeIcon("stopwatch", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 6.99L8 9.49"/> <path d="M8 1.6L8 3.63"/> <path d="M6.03 0.99L10.03 0.99"/> <path d="M14 3.49L12.43 5.12"/> <circle cx="8" cy="9.49" r="5.52"/> </g>');
var Storefront = /* @__PURE__ */ createStrokeIcon("storefront", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M0.97 6.13L0.97 4.58A0.32 0.32 0 0 1 1.01 4.44L2.39 1.67A0.32 0.32 0 0 1 2.68 1.49L13.32 1.49A0.32 0.32 0 0 1 13.61 1.67L14.99 4.44A0.32 0.32 0 0 1 15.03 4.58L15.03 6.13"/> <path d="M5.66 6.65A2.37 2.37 0 0 1 0.97 6.13"/> <path d="M10.32 6.65A2.37 2.37 0 0 1 5.68 6.65"/> <path d="M15.03 6.13A2.37 2.37 0 0 1 10.34 6.65"/> <path d="M1.97 8.05L1.97 14.51L14.03 14.51L14.03 8.05"/> <path d="M8 11.76L8 14.51"/> </g>');
var Sun = /* @__PURE__ */ createStrokeIcon("sun", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 0.97L8 2.55"/> <path d="M8 13.45L8 15.03"/> <path d="M0.97 8L2.55 8"/> <path d="M13.45 8L15.03 8"/> <path d="M4.13 4.13L3.03 3.03"/> <path d="M4.13 11.87L3.03 12.97"/> <path d="M11.87 4.13L12.97 3.03"/> <path d="M11.87 11.87L12.97 12.97"/> <circle cx="8" cy="8" r="3.01"/> </g>');
var Swatches = /* @__PURE__ */ createStrokeIcon("swatches", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M3.75 14.49A2.25 2.25 0 0 1 1.49 12.24L1.49 2.48A0.99 0.99 0 0 1 2.48 1.49L5.01 1.49A0.99 0.99 0 0 1 6 2.48L6 6.83"/> <path d="M3.75 10L13.52 10A0.99 0.99 0 0 1 14.51 10.99L14.51 13.52A0.99 0.99 0 0 1 13.52 14.51L3.75 14.51"/> <path d="M1.55 11.28L10.06 2.76A0.99 0.99 0 0 1 11.46 2.76L13.24 4.54A0.99 0.99 0 0 1 13.24 5.94L9.17 10"/> </g>');
var TShirt = /* @__PURE__ */ createStrokeIcon("t-shirt", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M5.61 1.49L0.75 1.49L0.75 6.51L3.49 6.51L3.49 14.51L12.51 14.51L12.51 6.51L15.25 6.51L15.25 1.49L10.39 1.49Q10.03 3.96 8 3.96Q5.97 3.96 5.61 1.49Z"/> </g>');
var Table = /* @__PURE__ */ createStrokeIcon("table", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.25 2L13.75 2A0.76 0.76 0 0 1 14.51 2.76L14.51 13.24A0.76 0.76 0 0 1 13.75 14L2.25 14A0.76 0.76 0 0 1 1.49 13.24L1.49 2.76A0.76 0.76 0 0 1 2.25 2Z"/> <path d="M1.49 6L14.51 6"/> <path d="M1.49 10L14.51 10"/> <path d="M5.49 6L5.49 14"/> </g>');
var Tabs = /* @__PURE__ */ createStrokeIcon("tabs", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2 2.51H14A1.01 1.01 0 0 1 15.01 3.52V12.48A1.01 1.01 0 0 1 14 13.49H2A1.01 1.01 0 0 1 0.99 12.48V3.52A1.01 1.01 0 0 1 2 2.51Z"/> <path d="M5.01 2.51L6.01 6.51H15.01"/> <path d="M10.03 2.51L10.98 6.51"/> </g>');
var Tag = /* @__PURE__ */ createStrokeIcon("tag", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M15.01 1.99L15.01 7.08A1 1 0 0 1 14.72 7.78L8.21 14.29A1 1 0 0 1 6.8 14.29L1.71 9.2A1 1 0 0 1 1.71 7.79L8.22 1.28A1 1 0 0 1 8.92 0.99L14.01 0.99A1 1 0 0 1 15.01 1.99Z"/> <circle cx="10.99" cy="5.01" r="1.01" fill="currentColor" stroke="none"/> </g>');
var TagsChevronDown = /* @__PURE__ */ createStrokeIcon("tags-chevron-down", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.51 11.59L2.51 0.97"/> <path d="M13.49 11.59L13.49 0.97"/> <path d="M2.51 11.48L8 15L13.49 11.48"/> <path d="M2.51 6.23L8 9.76L13.49 6.23"/> <path d="M2.51 0.97L8 4.49L13.49 0.97"/> </g>');
var TagsChevronLeft = /* @__PURE__ */ createStrokeIcon("tags-chevron-left", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M14.83 2.55L4.37 2.55"/> <path d="M14.83 13.45L4.37 13.45"/> <path d="M14.72 2.71L11.55 8L14.72 13.29"/> <path d="M9.65 2.55L6.27 8L9.65 13.45"/> <path d="M4.37 2.55L1.07 8L4.37 13.45"/> </g>');
var TagsChevronRight = /* @__PURE__ */ createStrokeIcon("tags-chevron-right", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.17 2.55L11.63 2.55"/> <path d="M1.17 13.45L11.63 13.45"/> <path d="M1.28 2.71L4.45 8L1.28 13.29"/> <path d="M6.35 2.55L9.73 8L6.35 13.45"/> <path d="M11.63 2.55L14.93 8L11.63 13.45"/> </g>');
var TagsChevronUp = /* @__PURE__ */ createStrokeIcon("tags-chevron-up", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.51 4.41L2.51 15.03"/> <path d="M13.49 4.41L13.49 15.03"/> <path d="M2.51 4.52L8 1L13.49 4.52"/> <path d="M2.51 9.77L8 6.24L13.49 9.77"/> <path d="M2.51 15.03L8 11.51L13.49 15.03"/> </g>');
var TerminalRectangle = /* @__PURE__ */ createStrokeIcon("terminal-rectangle", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2 2.51H14A1.01 1.01 0 0 1 15.01 3.52V12.48A1.01 1.01 0 0 1 14 13.49H2A1.01 1.01 0 0 1 0.99 12.48V3.52A1.01 1.01 0 0 1 2 2.51Z"/> <path d="M4.51 5.49L7.01 8L4.51 10.51"/> <path d="M9.01 10.51H12"/> </g>');
var Terminal = /* @__PURE__ */ createStrokeIcon("terminal", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M0.99 2.47L6.51 8L0.99 13.53"/> <path d="M8.48 13.49L15.03 13.49"/> </g>');
var TextAa = /* @__PURE__ */ createStrokeIcon("text-aa", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M0.99 12.26L3.95 3.76"/> <path d="M7.55 12.26L4.54 3.76"/> <path d="M1.7 10.24L6.83 10.24"/> <path d="M10.21 6.77Q11.26 5.47 12.64 5.47Q15.04 5.47 15.04 7.6L15.04 12.24"/> <path d="M11.36 8.99L15.04 8.25L15.04 9.79Q14.53 12.13 11.97 12.27Q10.03 12.27 10.03 10.6Q10.03 9.28 11.36 8.99Z"/> </g>');
var TextAb = /* @__PURE__ */ createStrokeIcon("text-ab", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M0.87 12.32L4 3.49L7.13 12.32"/> <path d="M2.13 10.24L5.87 10.24"/> <path d="M9.49 3.73L9.49 12.19"/> <path d="M9.49 3.73L12.37 3.73A2.13 2.13 0 0 1 12.37 8L9.49 8"/> <path d="M9.49 8L12.85 8A2.09 2.09 0 0 1 12.85 12.19L9.49 12.19"/> </g>');
var TextB = /* @__PURE__ */ createStrokeIcon("text-b", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M3.49 1.53L3.49 14.45"/> <path d="M3.49 1.53L8.7 1.53A3.23 3.23 0 0 1 8.7 8L3.49 8"/> <path d="M3.49 8L9.21 8A3.22 3.22 0 0 1 9.21 14.45L3.49 14.45"/> </g>');
var TextC = /* @__PURE__ */ createStrokeIcon("text-c", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M13.21 4.54A4.66 4.66 0 0 0 9.26 1.25A5.82 5.82 0 0 0 2.99 5.58A9.7 9.7 0 0 0 2.99 10.42A5.82 5.82 0 0 0 9.26 14.75A4.66 4.66 0 0 0 13.21 11.46"/> </g>');
var TextD = /* @__PURE__ */ createStrokeIcon("text-d", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M3.56 14.53V1.62H6.81C9.16 1.62 12.66 3.34 12.66 8.03C12.66 12.72 8.38 14.53 6.81 14.53H3.56Z"/> </g>');
var TextItalic = /* @__PURE__ */ createStrokeIcon("text-italic", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M11.97 1.47L9.48 1.52L6.54 14.48L9.02 14.53H3.99L6.52 14.48L9.46 1.52L6.98 1.47H11.97Z"/> </g>');
var TextJ = /* @__PURE__ */ createStrokeIcon("text-j", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M12 1.49V10.51A4 4 0 0 1 4 10.51V9.97"/> </g>');
var TextR = /* @__PURE__ */ createStrokeIcon("text-r", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4 1.49L4 14.51"/> <path d="M4 1.49L8.48 1.49A3.47 3.47 0 0 1 8.48 8.43L4 8.43"/> <path d="M9.02 8.65Q10.67 9.6 11.25 11.09L11.79 14.51"/> </g>');
var TextS = /* @__PURE__ */ createStrokeIcon("text-s", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M12.43 4.37Q12 2.4 9.87 1.39Q8 0.96 5.97 1.6Q3.73 2.4 3.57 4.37Q3.52 5.87 4.8 6.77Q5.87 7.47 8 8Q10.13 8.53 11.2 9.17Q12.43 9.92 12.37 11.63Q12.27 13.44 10.13 14.29Q8 15.04 5.87 14.29Q3.84 13.44 3.57 11.57"/> </g>');
var TextStrikethrough = /* @__PURE__ */ createStrokeIcon("text-strikethrough", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M12.4 4.37Q12.21 3.49 11.63 2.75Q9.89 1.25 8 1.25Q6.03 1.25 4.72 2.21Q3.57 3.23 3.57 4.35Q3.57 5.31 4.11 5.97Q4.53 6.67 5.55 7.17Q6.77 7.68 8 8Q9.23 8.32 10.45 8.83Q11.47 9.33 11.89 10.03Q12.43 10.69 12.43 11.65Q12.43 12.77 11.28 13.79Q9.97 14.75 8 14.75Q6.11 14.75 4.37 13.25Q3.79 12.51 3.6 11.63"/> <path d="M1.01 8L14.99 8"/> </g>');
var TextTSquare = /* @__PURE__ */ createStrokeIcon("text-t-square", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <rect x="1.49" y="1.49" width="13.01" height="13.01" rx="1.52"/> <path d="M10.48 5.47L8.03 5.52L7.99 10.53L7.97 5.52L5.47 5.48L10.48 5.47Z"/> </g>');
var TextT = /* @__PURE__ */ createStrokeIcon("text-t", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M13.47 1.47L8.03 1.52L7.99 14.53L7.97 1.52L2.48 1.48L13.47 1.47Z"/> </g>');
var TextTt = /* @__PURE__ */ createStrokeIcon("text-tt", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.99 2.53L8.99 2.48L0.99 2.5L4.99 2.53ZM4.99 2.53L4.98 13.54"/> <path d="M14.96 7.49H12.03L11.99 13.52L11.97 7.49L8.98 7.47L14.96 7.49Z"/> </g>');
var TextY = /* @__PURE__ */ createStrokeIcon("text-y", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M12.51 1.51L8.03 8.51L7.99 14.53L7.97 8.51L3.48 1.44L8 8.49L12.51 1.51Z"/> </g>');
var ThinkingHigh = /* @__PURE__ */ createStrokeIcon("thinking-high", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M12 14.51L12 12.69Q12.05 11.52 12.55 11A5.62 5.62 0 1 0 2.91 6.6L1.6 9.92Q1.39 10.99 2.29 11.01L3.49 11.01L3.49 13.01Q3.63 14.4 5.01 14.51L6.99 14.51"/> <circle cx="8.51" cy="6.99" r="2.99"/> </g>');
var ThinkingLow = /* @__PURE__ */ createStrokeIcon("thinking-low", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M12 14.51L12 12.69Q12.05 11.52 12.55 11A5.62 5.62 0 1 0 2.91 6.6L1.6 9.92Q1.39 10.99 2.29 11.01L3.49 11.01L3.49 13.01Q3.63 14.4 5.01 14.51L6.99 14.51"/> <circle cx="8.48" cy="6.99" r="0.99" fill="currentColor" stroke="none"/> </g>');
var ThinkingMedium = /* @__PURE__ */ createStrokeIcon("thinking-medium", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M12 14.51L12 12.69Q12.05 11.52 12.55 11A5.62 5.62 0 1 0 2.91 6.6L1.6 9.92Q1.39 10.99 2.29 11.01L3.49 11.01L3.49 13.01Q3.63 14.4 5.01 14.51L6.99 14.51"/> <circle cx="8.51" cy="6.99" r="2"/> </g>');
var ThreadsParallel = /* @__PURE__ */ createStrokeIcon("threads-parallel", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M14.96 11.97L0.99 12"/> <path d="M14.96 7.97L0.99 8"/> <path d="M14.96 3.97L0.99 4"/> </g>');
var ThreadsSingle = /* @__PURE__ */ createStrokeIcon("threads-single", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M14.96 7.97L0.99 8"/> </g>');
var ThreeBars = /* @__PURE__ */ createStrokeIcon("three-bars", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <rect x="2.64" y="3.6" width="10.77" height="0.8"/> <rect x="2.64" y="7.6" width="10.77" height="0.8"/> <rect x="2.64" y="11.6" width="10.77" height="0.8"/> </g>');
var ThumbsDown = /* @__PURE__ */ createStrokeIcon("thumbs-down", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M11.49 1.49L15.01 1.49L15.01 8L11.49 8Z"/> <path d="M11.49 8L8.7 14.24Q8 14.61 7.25 14.4Q6.51 14.08 6.51 13.33L6.51 10.02L3.16 10.02Q1.71 9.81 1.65 8.53L2.41 2.77Q2.45 1.55 3.63 1.49L11.49 1.49"/> </g>');
var ThumbsUp = /* @__PURE__ */ createStrokeIcon("thumbs-up", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.49 8.08L1.49 14.51L12.64 14.51Q14.03 14.4 14.19 13.12L14.8 7.47Q14.93 6.03 13.33 6L10 6L10 2.51Q9.97 1.55 9.01 1.49Q8.21 1.44 7.89 2.24L4.87 7.85L1.49 8.08"/> <path d="M5.01 8.29L5.01 14.29"/> </g>');
var TrafficCone = /* @__PURE__ */ createStrokeIcon("traffic-cone", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M7.28 2.22L7.54 1.88L7.96 1.74L8.39 1.84L8.67 2.12L13.51 14L15.02 14.02H0.98L2.49 14L7.28 2.22Z"/> <path d="M5.5 7.01L10.47 7.01"/> <path d="M3.9 10.48L12.07 10.48"/> </g>');
var Trash = /* @__PURE__ */ createStrokeIcon("trash", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M3.01 3.51L3.01 13.71Q3.09 14.99 4.48 14.99L11.52 14.99Q12.91 14.99 12.99 13.71L12.99 3.51"/> <path d="M5.64 2.73L6.05 0.99L9.95 0.99L10.36 2.73"/> <path d="M1.49 3.51L14.51 3.51"/> <path d="M6.51 6.47L6.51 12.04"/> <path d="M9.49 6.47L9.49 12.04"/> </g>');
var Tray = /* @__PURE__ */ createStrokeIcon("tray", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.64 1.49H11.36A1.5 1.5 0 0 1 12.8 2.57L14.51 8.52V13.51A1 1 0 0 1 13.51 14.51H2.49A1 1 0 0 1 1.49 13.51V8.52L3.2 2.57A1.5 1.5 0 0 1 4.64 1.49Z"/> <path d="M1.86 7.27A0.97 0.97 0 0 0 2.79 8.51H5L6.02 10.51H9.98L11 8.51H13.21A0.97 0.97 0 0 0 14.14 7.27"/> </g>');
var TreasureChest = /* @__PURE__ */ createStrokeIcon("treasure-chest", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.49 2.03H11.51A3 3 0 0 1 14.51 5.03V13.97H1.49V5.03A3 3 0 0 1 4.49 2.03Z"/> <path d="M1.49 7.49H14.51"/> <path d="M4.49 2.03V13.97M11.51 2.03V13.97"/> <path d="M8 7.49V9.99"/> </g>');
var TrendingDown = /* @__PURE__ */ createStrokeIcon("trending-down", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1 3.5L6 8.51L8.51 6L15.01 12.5"/> <path d="M15.01 8V12.5H10.51"/> </g>');
var TrendingUp = /* @__PURE__ */ createStrokeIcon("trending-up", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M14.96 3.49L15.02 8.05L15.01 3.53L8.56 9.98L6.03 7.5L0.99 12.5L5.97 7.5L8.47 9.99L14.97 3.49L10.48 3.47L14.96 3.49Z"/> </g>');
var TriangleSmallDown = /* @__PURE__ */ createStrokeIcon("triangle-small-down", "0 0 16 16", "currentColor", '<path d="M10.99 6.4Q11.2 6.4 11.36 6.48Q11.52 6.56 11.57 6.75Q11.63 6.93 11.6 7.12Q11.57 7.31 11.47 7.47L8.43 10.45Q8.27 10.61 8 10.61Q7.73 10.61 7.57 10.45L4.53 7.47Q4.43 7.31 4.4 7.12Q4.37 6.93 4.43 6.75Q4.48 6.56 4.64 6.48Q4.8 6.4 5.01 6.4Z"/>');
var TriangleSmallLeft = /* @__PURE__ */ createStrokeIcon("triangle-small-left", "0 0 16 16", "currentColor", '<path d="M8.53 4.53Q8.69 4.43 8.88 4.4Q9.07 4.37 9.25 4.43Q9.44 4.48 9.52 4.64Q9.6 4.8 9.6 5.01V10.99Q9.6 11.2 9.52 11.36Q9.44 11.52 9.25 11.57Q9.07 11.63 8.88 11.6Q8.69 11.57 8.53 11.47L5.55 8.43Q5.39 8.27 5.39 8Q5.39 7.73 5.55 7.57Z"/>');
var TriangleSmallRight = /* @__PURE__ */ createStrokeIcon("triangle-small-right", "0 0 16 16", "currentColor", '<path d="M6.77 4.43Q6.93 4.37 7.12 4.4Q7.31 4.43 7.47 4.53L10.45 7.57Q10.61 7.73 10.61 8Q10.61 8.27 10.45 8.43L7.47 11.47Q7.31 11.57 7.12 11.6Q6.93 11.63 6.75 11.57Q6.56 11.52 6.48 11.36Q6.4 11.2 6.4 10.99V5.01Q6.4 4.8 6.48 4.64Q6.56 4.48 6.77 4.43Z"/>');
var TriangleSmallUp = /* @__PURE__ */ createStrokeIcon("triangle-small-up", "0 0 16 16", "currentColor", '<path d="M7.57 5.55Q7.73 5.39 8 5.39Q8.27 5.39 8.43 5.55L11.47 8.53Q11.57 8.69 11.6 8.88Q11.63 9.07 11.57 9.25Q11.52 9.44 11.36 9.52Q11.2 9.6 10.99 9.6H5.01Q4.8 9.6 4.64 9.52Q4.48 9.44 4.43 9.25Q4.37 9.07 4.4 8.88Q4.43 8.69 4.53 8.53Z"/>');
var Twig = /* @__PURE__ */ createStrokeIcon("twig", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M7.01 1.49V8.49L4.48 12L1.5 14.51"/> <path d="M7.01 8.49L10.76 6.24L14.5 1.51"/> <path d="M10.76 6.24H14.99M4.48 12H10.77"/> </g>');
var UnfoldDashed = /* @__PURE__ */ createStrokeIcon("unfold-dashed", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M11 12L11.05 11.95L7.99 15.02L4.95 11.95L8 15L11 12Z"/> <path d="M7.98 0.99L11.05 4.05L8 1L4.95 4.05L7.98 0.99Z"/> <path d="M2.96 7.97L3.01 8.01H1.47L2.96 7.97Z"/> <path d="M6.8 7.97L6.85 8.01H5.31L6.8 7.97Z"/> <path d="M10.64 7.97L10.69 8.01H9.15L10.64 7.97Z"/> <path d="M14.48 7.97L14.53 8.01H12.99L14.48 7.97Z"/> </g>');
var Unmute = /* @__PURE__ */ createStrokeIcon("unmute", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 2.98L7.5 2.61L4.05 5.86L1.57 5.86A0.6 0.6 0 0 0 0.97 6.46L0.97 9.54A0.6 0.6 0 0 0 1.57 10.14L4.05 10.14L7.5 13.39L8 13.02Z"/> <path d="M11 6.27A2 2 0 0 1 11 9.73"/> <path d="M11 3.11A5 5 0 0 1 11 12.89"/> </g>');
var Unverified = /* @__PURE__ */ createStrokeIcon("unverified", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8.68 1.09L8.38 0.89L8 0.82L7.45 0.99L5.76 2.64L3.44 2.65L2.92 2.92L2.65 3.44L2.64 5.76L0.99 7.45L0.82 8L0.99 8.55L2.64 10.24L2.65 12.56L2.92 13.08L3.44 13.35L5.82 13.37L7.32 14.9L7.62 15.11L8 15.18L8.38 15.11L8.68 14.9L10.18 13.37L12.56 13.35L13.08 13.08L13.35 12.56L13.37 10.18L14.9 8.68L15.11 8.38L15.18 8L15.11 7.62L14.9 7.32L13.37 5.82L13.35 3.44L13.08 2.92L12.56 2.65L10.24 2.64L8.68 1.09Z"/> <path d="M8.1 5.25L8.66 5.36L9.11 5.66L9.42 6.11L9.52 6.72L9.38 7.2L9.05 7.65L8.63 7.93L7.97 8.13L7.94 8.77L7.98 8.04L8.47 7.95L8.94 7.73L9.39 7.11L9.45 6.35L9.25 5.85L8.87 5.47L8.63 5.35L8.13 5.25L7.27 5.27L6.58 5.61L6.24 6.04L6.26 5.94L6.11 6.27L6.48 5.7L6.91 5.39L7.31 5.27L8.1 5.25Z"/> <circle cx="7.97" cy="10.98" r="0.87" fill="currentColor" stroke="none"/> </g>');
var Vault = /* @__PURE__ */ createStrokeIcon("vault", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.4 1.49L13.6 1.49A0.91 0.91 0 0 1 14.51 2.4L14.51 13.6A0.91 0.91 0 0 1 13.6 14.51L2.4 14.51A0.91 0.91 0 0 1 1.49 13.6L1.49 2.4A0.91 0.91 0 0 1 2.4 1.49Z"/> <path d="M5.66 5.66L4.68 4.68"/> <path d="M5.66 10.34L4.68 11.32"/> <path d="M10.34 5.66L11.32 4.68"/> <path d="M10.34 10.34L11.32 11.32"/> <circle cx="8" cy="8" r="2.51"/> </g>');
var Verified = /* @__PURE__ */ createStrokeIcon("verified", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8.68 1.1L8.19 0.84H7.81L7.45 0.99L5.82 2.63L3.44 2.65L2.92 2.92L2.65 3.44L2.63 5.82L1.1 7.32L0.89 7.62L0.82 8L0.99 8.55L2.64 10.24V12.54L2.96 13.11L3.46 13.35L5.82 13.37L7.32 14.9L7.62 15.11L8 15.18L8.38 15.11L8.68 14.9L10.18 13.37L12.53 13.36L13.08 13.08L13.36 12.53V10.24L15.01 8.55L15.18 8L15.11 7.62L14.9 7.32L13.37 5.82L13.35 3.46L13.11 2.96L12.54 2.64L10.18 2.63L8.68 1.1Z"/> <path d="M10.26 6.51L10.29 6.45L7.63 9.15L7.41 9.29L6.94 9.21L5.7 7.95L7.25 9.51L10.26 6.51Z"/> </g>');
var Versions = /* @__PURE__ */ createStrokeIcon("versions", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8.01 2.51H14.01A1 1 0 0 1 15.01 3.51V12.49A1 1 0 0 1 14.01 13.49H8.01A1 1 0 0 1 7.01 12.49V3.51A1 1 0 0 1 8.01 2.51Z"/> <path d="M4 4.49V11.51M0.99 6V10"/> </g>');
var Vm = /* @__PURE__ */ createStrokeIcon("vm", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <rect x="1.49" y="2" width="13.02" height="8.51" rx="0.85"/> <path d="M8 11.15V13.4M4.27 14H11.73"/> </g>');
var VrHeadsetHead = /* @__PURE__ */ createStrokeIcon("vr-headset-head", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 7.49L12.49 7.49A2.01 2.01 0 0 1 14.51 9.51L14.51 12.49A2.01 2.01 0 0 1 12.49 14.51L11.43 14.51A1.95 1.95 0 0 1 9.94 13.81L8.6 12.2A0.78 0.78 0 0 0 7.4 12.2L6.06 13.81A1.95 1.95 0 0 1 4.57 14.51L3.51 14.51A2.01 2.01 0 0 1 1.49 12.49L1.49 9.51A2.01 2.01 0 0 1 3.51 7.49Z"/> <path d="M3.05 7.15A4.95 4.95 0 0 1 12.95 7.15"/> <path d="M8 0.99L8 7.49"/> </g>');
var VrHeadset = /* @__PURE__ */ createStrokeIcon("vr-headset", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.99 3.49L13.01 3.49Q15.01 3.65 15.01 5.49L15.01 10.51Q15.01 12.35 13.01 12.51L12 12.51Q11.09 12.45 10.45 11.8L8.17 8.75Q8 9.23 7.83 8.75L5.55 11.8Q4.91 12.45 4 12.51L2.99 12.51Q0.99 12.35 0.99 10.51L0.99 5.49Q0.99 3.65 2.99 3.49Z"/> </g>');
var Vr = /* @__PURE__ */ createStrokeIcon("vr", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 1.76Q5.57 1.76 3.62 2.35Q1.52 2.96 0.99 4.48L0.99 12Q0.99 12.77 2.04 13.44Q3.01 14.05 4.56 14.4Q4.99 14.48 4.99 14.32L4.99 7.44Q4.99 6.8 4.69 6.91Q2.8 6.56 1.84 5.68L1.2 5.41"/> <path d="M8 1.76Q10.43 1.76 12.38 2.35Q14.48 2.96 15.01 4.48L15.01 12Q15.01 12.77 13.96 13.44Q12.99 14.05 11.44 14.4Q11.01 14.48 11.01 14.32L11.01 7.44Q11.01 6.8 11.31 6.91Q13.2 6.56 14.16 5.68L14.8 5.41"/> <path d="M4.99 9.41Q8 9.12 11.01 9.41"/> </g>');
var Wallet = /* @__PURE__ */ createStrokeIcon("wallet", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M1.49 1.49H12A2.51 2.51 0 0 1 14.51 4V12A2.51 2.51 0 0 1 12 14.51H1.49Z"/> <path d="M1.49 4.75H11.25"/> <circle cx="5.01" cy="9.63" r="1" fill="currentColor" stroke="none"/> </g>');
var Warning = /* @__PURE__ */ createStrokeIcon("warning", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M6.49 2.37C7.5 0.64 8.5 0.64 9.51 2.37L14.59 11.15C15.7 13.05 15.15 14 12.95 14H3.05C0.85 14 0.3 13.05 1.41 11.15L6.49 2.37Z"/> <path d="M8 5.5V8"/> <circle cx="8" cy="11" r="1" fill="currentColor" stroke="none"/> </g>');
var Watch = /* @__PURE__ */ createStrokeIcon("watch", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M5.49 3.38A5.26 5.26 0 0 0 5.49 12.62M10.51 3.38A5.26 5.26 0 0 1 10.51 12.62"/> <path d="M5.49 3.25V0.75H10.51V3.25Z"/> <path d="M5.49 12.75V15.25H10.51V12.75Z"/> <path d="M8 5.76V8H5.76"/> </g>');
var Waveform = /* @__PURE__ */ createStrokeIcon("waveform", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.75 1.49V14.51M11.25 1.49V14.51"/> <path d="M8 4.49V11.51"/> <path d="M1.49 5.49V10.51M14.51 5.49V10.51"/> </g>');
var WholeWord = /* @__PURE__ */ createStrokeIcon("whole-word", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M0.51 11.55L0.51 13.47L15.49 13.47L15.49 11.55"/> <path d="M3.55 6.08Q3.84 5.88 4.91 5.88Q6.39 5.88 6.39 7.47L6.39 10.43"/> <path d="M6.28 7.92L3.95 8.32Q3.01 8.48 3.01 9.17Q3.01 10.63 3.84 10.63L5.12 10.63Q5.87 10.63 6.19 9.81"/> <path d="M8.92 3.49L8.92 10.37"/> <path d="M8.92 6.83Q9.87 5.84 11.04 5.84Q13.01 5.84 13.01 8.11Q13.01 10.65 10.99 10.65Q9.87 10.65 8.92 9.92"/> </g>');
var Window = /* @__PURE__ */ createStrokeIcon("window", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <rect x="0.99" y="2.51" width="14.03" height="10.99" rx="0.99"/> <circle cx="4.11" cy="5.6" r="0.89" fill="currentColor" stroke="none"/> <circle cx="6.61" cy="5.6" r="0.89" fill="currentColor" stroke="none"/> <circle cx="9.11" cy="5.59" r="0.88" fill="currentColor" stroke="none"/> </g>');
var Windows = /* @__PURE__ */ createStrokeIcon("windows", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <rect x="0.99" y="5.49" width="11.01" height="8" rx="1.04"/> <path d="M14.01 2.48L14.38 2.55L14.71 2.78L14.9 3.03L15.01 3.41L15.02 10.56L15.01 3.49L14.92 3.1L14.66 2.78L14.39 2.61L14.06 2.53L3.98 2.51L14.01 2.48Z"/> </g>');
var Wrench = /* @__PURE__ */ createStrokeIcon("wrench", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M12.12 1.37L9.99 3.51A1.77 1.77 0 0 0 12.49 6.01L14.63 3.88A4.76 4.76 0 0 1 8.38 10.12L4.23 14.28A1.77 1.77 0 0 1 1.72 11.77L5.88 7.62A4.76 4.76 0 0 1 12.12 1.37Z"/> </g>');
var XCircle = /* @__PURE__ */ createStrokeIcon("x-circle", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <circle cx="8" cy="8" r="7.01"/> <path d="M5.47 5.47L10.53 10.53M10.53 5.47L5.47 10.53"/> </g>');
var Yarn = /* @__PURE__ */ createStrokeIcon("yarn", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <circle cx="8" cy="8" r="7.01"/> <path d="M15.01 8.08A6.87 6.87 0 0 0 8.08 15.01"/> <path d="M13.95 4.29A10.25 10.25 0 0 0 4.29 13.95"/> <path d="M1.02 7.36A7.21 7.21 0 0 1 6.47 8.18"/> <path d="M2.41 3.77A9.75 9.75 0 0 1 9.62 5.52"/> </g>');
var Zipper = /* @__PURE__ */ createStrokeIcon("zipper", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M2.99 1.49H13.01C13.41 1.49 13.79 1.65 14.07 1.93C14.35 2.21 14.51 2.59 14.51 2.99V13.01C14.51 13.41 14.35 13.79 14.07 14.07C13.79 14.35 13.41 14.51 13.01 14.51H2.99C2.59 14.51 2.21 14.35 1.93 14.07C1.65 13.79 1.49 13.41 1.49 13.01V2.99C1.49 2.59 1.65 2.21 1.93 1.93C2.21 1.65 2.59 1.49 2.99 1.49Z"/> <path d="M8 1.49V11"/> <path d="M5.76 4.99H10.24M5.76 8.51H10.24"/> </g>');
var ZoomIn = /* @__PURE__ */ createStrokeIcon("zoom-in", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <circle cx="6.51" cy="6.51" r="4.99"/> <path d="M10.04 10.04L14 14"/> <path d="M6.51 4.51V8.51M4.51 6.51H8.51"/> </g>');
var ZoomOut = /* @__PURE__ */ createStrokeIcon("zoom-out", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <circle cx="6.51" cy="6.51" r="4.99"/> <path d="M10.04 10.04L14 14"/> <path d="M4.51 6.51H8.51"/> </g>');
var Zzz = /* @__PURE__ */ createStrokeIcon("zzz", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M12.46 11.49L12.54 11.52L12.53 11.44L9.48 14.48L12.5 14.52L9.53 14.54L9.49 14.47L9.43 14.57L12.44 11.49L9.46 11.47L12.46 11.49Z"/> <path d="M14.48 1.47L14.45 1.59L8.03 7.49L14.54 7.52L7.97 7.49L7.99 7.53V7.45L7.95 7.52L14.48 1.52L7.99 1.47H14.48Z"/> <path d="M4.98 7.01L5.03 7.05L5.04 6.99L1.53 11.01L5.04 11.02L4.98 10.96V11.04L1.51 11.02L1.47 10.95L1.45 11.04L4.98 7.01ZM4.98 7.01L1.47 6.98"/> </g>');
var fill_exports = {};
__export(fill_exports, {
  AlarmClockFill: () => AlarmClockFill,
  ArrowBlockDownFill: () => ArrowBlockDownFill,
  ArrowBlockLeftFill: () => ArrowBlockLeftFill,
  ArrowBlockLineDownFill: () => ArrowBlockLineDownFill,
  ArrowBlockLineLeftFill: () => ArrowBlockLineLeftFill,
  ArrowBlockLineRightFill: () => ArrowBlockLineRightFill,
  ArrowBlockLineUpFill: () => ArrowBlockLineUpFill,
  ArrowBlockRightFill: () => ArrowBlockRightFill,
  ArrowBlockUpFill: () => ArrowBlockUpFill,
  ArrowCircleDownFill: () => ArrowCircleDownFill,
  ArrowCircleLeftFill: () => ArrowCircleLeftFill,
  ArrowCircleRightFill: () => ArrowCircleRightFill,
  ArrowCircleUpFill: () => ArrowCircleUpFill,
  ArrowSquareDownFill: () => ArrowSquareDownFill,
  ArrowSquareLeftDownFill: () => ArrowSquareLeftDownFill,
  ArrowSquareLeftFill: () => ArrowSquareLeftFill,
  ArrowSquareLeftUpFill: () => ArrowSquareLeftUpFill,
  ArrowSquareRightDownFill: () => ArrowSquareRightDownFill,
  ArrowSquareRightFill: () => ArrowSquareRightFill,
  ArrowSquareRightUpFill: () => ArrowSquareRightUpFill,
  ArrowSquareUpFill: () => ArrowSquareUpFill,
  AtomFill: () => AtomFill,
  BoardKanbanFill: () => BoardKanbanFill,
  BookOpenFill: () => BookOpenFill,
  BookmarkFill: () => BookmarkFill,
  BowtieFill: () => BowtieFill,
  BrowserFill: () => BrowserFill,
  BrowsersFill: () => BrowsersFill,
  BugFill: () => BugFill,
  CameraFill: () => CameraFill,
  CdFill: () => CdFill,
  ChartPieFill: () => ChartPieFill,
  ChatBubbleChevronsLeftRightFill: () => ChatBubbleChevronsLeftRightFill,
  ChatBubbleEllipsisFill: () => ChatBubbleEllipsisFill,
  ChatBubbleFill: () => ChatBubbleFill,
  ChatBubbleQuestionFill: () => ChatBubbleQuestionFill,
  ChatBubblesFill: () => ChatBubblesFill,
  CheckCircleFill: () => CheckCircleFill,
  CheckSquareFill: () => CheckSquareFill,
  ChevronCircleDownFill: () => ChevronCircleDownFill,
  ChevronCircleLeftFill: () => ChevronCircleLeftFill,
  ChevronCircleRightFill: () => ChevronCircleRightFill,
  ChevronCircleUpFill: () => ChevronCircleUpFill,
  CircleCircleFill: () => CircleCircleFill,
  CircleFill: () => CircleFill,
  CirclesFill: () => CirclesFill,
  ClockFill: () => ClockFill,
  CloneFill: () => CloneFill,
  CloudFill: () => CloudFill,
  CogFill: () => CogFill,
  CollectionFill: () => CollectionFill,
  CollectionPlusFill: () => CollectionPlusFill,
  ColorModeFill: () => ColorModeFill,
  CompassFill: () => CompassFill,
  CookieFill: () => CookieFill,
  CopyFill: () => CopyFill,
  CreditCardFill: () => CreditCardFill,
  CrownFill: () => CrownFill,
  CubeFill: () => CubeFill,
  CubeNodesFill: () => CubeNodesFill,
  CubeTransparentFill: () => CubeTransparentFill,
  CurrencyEthFill: () => CurrencyEthFill,
  CursorLogoFill: () => CursorLogoFill,
  DatabaseFill: () => DatabaseFill,
  DebugStartFill: () => DebugStartFill,
  DebugStopFill: () => DebugStopFill,
  DeviceCameraFill: () => DeviceCameraFill,
  DeviceCameraVideoFill: () => DeviceCameraVideoFill,
  DiffAddedFill: () => DiffAddedFill,
  DiffFill: () => DiffFill,
  DiffIgnoredFill: () => DiffIgnoredFill,
  DiffModifiedFill: () => DiffModifiedFill,
  DiffMultipleFill: () => DiffMultipleFill,
  DiffRemovedFill: () => DiffRemovedFill,
  DiffRenamedFill: () => DiffRenamedFill,
  DiffSingleFill: () => DiffSingleFill,
  DisplayFill: () => DisplayFill,
  DisplaysFill: () => DisplaysFill,
  DropFill: () => DropFill,
  ElephantFill: () => ElephantFill,
  ErrorFill: () => ErrorFill,
  ExclamationCircleFill: () => ExclamationCircleFill,
  ExtensionsFill: () => ExtensionsFill,
  EyeFill: () => EyeFill,
  FileFill: () => FileFill,
  FileTextFill: () => FileTextFill,
  FileTypeBazelFill: () => FileTypeBazelFill,
  FileTypeBevyFill: () => FileTypeBevyFill,
  FileTypeBicepFill: () => FileTypeBicepFill,
  FileTypeBiomejsFill: () => FileTypeBiomejsFill,
  FileTypeBowerFill: () => FileTypeBowerFill,
  FileTypeBunFill: () => FileTypeBunFill,
  FileTypeClojureFill: () => FileTypeClojureFill,
  FileTypeCrystalFill: () => FileTypeCrystalFill,
  FileTypeDartFill: () => FileTypeDartFill,
  FileTypeDockerFill: () => FileTypeDockerFill,
  FileTypeElixirFill: () => FileTypeElixirFill,
  FileTypeEslintFill: () => FileTypeEslintFill,
  FileTypeFSharpFill: () => FileTypeFSharpFill,
  FileTypeFirebaseFill: () => FileTypeFirebaseFill,
  FileTypeGeckodriverFill: () => FileTypeGeckodriverFill,
  FileTypeGitMetaFill: () => FileTypeGitMetaFill,
  FileTypeGodotFill: () => FileTypeGodotFill,
  FileTypeGrailsFill: () => FileTypeGrailsFill,
  FileTypeGraphqlFill: () => FileTypeGraphqlFill,
  FileTypeGroovyFill: () => FileTypeGroovyFill,
  FileTypeGruntFill: () => FileTypeGruntFill,
  FileTypeHamlFill: () => FileTypeHamlFill,
  FileTypeHandlebarsFill: () => FileTypeHandlebarsFill,
  FileTypeIonicFill: () => FileTypeIonicFill,
  FileTypeJuliaFill: () => FileTypeJuliaFill,
  FileTypeJupyterFill: () => FileTypeJupyterFill,
  FileTypeKotlinFill: () => FileTypeKotlinFill,
  FileTypeLiquidFill: () => FileTypeLiquidFill,
  FileTypeMavenFill: () => FileTypeMavenFill,
  FileTypeNpmFill: () => FileTypeNpmFill,
  FileTypeOcamlFill: () => FileTypeOcamlFill,
  FileTypeOdataFill: () => FileTypeOdataFill,
  FileTypePerlFill: () => FileTypePerlFill,
  FileTypePlatformioFill: () => FileTypePlatformioFill,
  FileTypePowershellFill: () => FileTypePowershellFill,
  FileTypePrettierFill: () => FileTypePrettierFill,
  FileTypePrismaFill: () => FileTypePrismaFill,
  FileTypePrologFill: () => FileTypePrologFill,
  FileTypePuppetFill: () => FileTypePuppetFill,
  FileTypePythonFill: () => FileTypePythonFill,
  FileTypeRescriptFill: () => FileTypeRescriptFill,
  FileTypeRollupFill: () => FileTypeRollupFill,
  FileTypeRustFill: () => FileTypeRustFill,
  FileTypeScalaFill: () => FileTypeScalaFill,
  FileTypeSlimFill: () => FileTypeSlimFill,
  FileTypeSublimeFill: () => FileTypeSublimeFill,
  FileTypeSwiftFill: () => FileTypeSwiftFill,
  FileTypeTerraformFill: () => FileTypeTerraformFill,
  FileTypeViteFill: () => FileTypeViteFill,
  FileTypeVscFill: () => FileTypeVscFill,
  FileTypeVueFill: () => FileTypeVueFill,
  FileTypeWebAssemblyFill: () => FileTypeWebAssemblyFill,
  FileTypeWebpackFill: () => FileTypeWebpackFill,
  FileTypeWindowsFill: () => FileTypeWindowsFill,
  FileTypeYarnFill: () => FileTypeYarnFill,
  FilesFill: () => FilesFill,
  FilmStripFill: () => FilmStripFill,
  FlagFill: () => FlagFill,
  FloppyDiscFill: () => FloppyDiscFill,
  FolderFill: () => FolderFill,
  GemFill: () => GemFill,
  GitBranchFill: () => GitBranchFill,
  GitCommitFill: () => GitCommitFill,
  GitCommitHorizontalFill: () => GitCommitHorizontalFill,
  GitCompareFill: () => GitCompareFill,
  GitForkFill: () => GitForkFill,
  GitMergeFill: () => GitMergeFill,
  GitPullFill: () => GitPullFill,
  GitPullRequestClosedFill: () => GitPullRequestClosedFill,
  GitPullRequestCreateFill: () => GitPullRequestCreateFill,
  GitPullRequestDoneFill: () => GitPullRequestDoneFill,
  GitPullRequestDraftFill: () => GitPullRequestDraftFill,
  GitPullRequestFill: () => GitPullRequestFill,
  GitPushFill: () => GitPushFill,
  GlobeFill: () => GlobeFill,
  HeartFill: () => HeartFill,
  HexagonFill: () => HexagonFill,
  ICircleFill: () => ICircleFill,
  ImageFill: () => ImageFill,
  ImageSquareFill: () => ImageSquareFill,
  IssueClosedFill: () => IssueClosedFill,
  LaptopFill: () => LaptopFill,
  LayersFill: () => LayersFill,
  LayoutPanelBottomFill: () => LayoutPanelBottomFill,
  LayoutSidebarLeftFill: () => LayoutSidebarLeftFill,
  LayoutSidebarRightFill: () => LayoutSidebarRightFill,
  LayoutSplitHorizontalFill: () => LayoutSplitHorizontalFill,
  LayoutSplitVerticalFill: () => LayoutSplitVerticalFill,
  LightbulbFill: () => LightbulbFill,
  LightbulbSparkleFill: () => LightbulbSparkleFill,
  LightningFill: () => LightningFill,
  LinkExternalFill: () => LinkExternalFill,
  ListTodoFill: () => ListTodoFill,
  LockLockedFill: () => LockLockedFill,
  LockUnlockedFill: () => LockUnlockedFill,
  MagnifyingGlassMinusFill: () => MagnifyingGlassMinusFill,
  MagnifyingGlassPlusFill: () => MagnifyingGlassPlusFill,
  MailFill: () => MailFill,
  MapPinFill: () => MapPinFill,
  MicFill: () => MicFill,
  MinusCircleFill: () => MinusCircleFill,
  MobileFill: () => MobileFill,
  MoonFill: () => MoonFill,
  MusicFill: () => MusicFill,
  MuteFill: () => MuteFill,
  OwlFill: () => OwlFill,
  PackageFill: () => PackageFill,
  PackageZipperFill: () => PackageZipperFill,
  PaletteFill: () => PaletteFill,
  PaperplaneFill: () => PaperplaneFill,
  PassFill: () => PassFill,
  PauseCircleFill: () => PauseCircleFill,
  PentagonFill: () => PentagonFill,
  PersonFill: () => PersonFill,
  PinFill: () => PinFill,
  PipeFill: () => PipeFill,
  PlanFill: () => PlanFill,
  PlayCircleFill: () => PlayCircleFill,
  PlayFill: () => PlayFill,
  PlugFill: () => PlugFill,
  PlusCircleFill: () => PlusCircleFill,
  PointerArrowFill: () => PointerArrowFill,
  PugFill: () => PugFill,
  QuestionCircleFill: () => QuestionCircleFill,
  RemoteControlFill: () => RemoteControlFill,
  RobotFill: () => RobotFill,
  SealFill: () => SealFill,
  ShapesSquareCircleFill: () => ShapesSquareCircleFill,
  ShieldCheckFill: () => ShieldCheckFill,
  ShieldFill: () => ShieldFill,
  ShieldQuestionFill: () => ShieldQuestionFill,
  ShieldXFill: () => ShieldXFill,
  SlidersFill: () => SlidersFill,
  SmileyHappyFill: () => SmileyHappyFill,
  SmileyNeutralFill: () => SmileyNeutralFill,
  SmileySadFill: () => SmileySadFill,
  SquareFill: () => SquareFill,
  SquaresFill: () => SquaresFill,
  SquaresMinusFill: () => SquaresMinusFill,
  SquaresPlusFill: () => SquaresPlusFill,
  SquaresXFill: () => SquaresXFill,
  StarFill: () => StarFill,
  StopCircleFill: () => StopCircleFill,
  StopFill: () => StopFill,
  SunFill: () => SunFill,
  TableFill: () => TableFill,
  TagFill: () => TagFill,
  TagsChevronDownFill: () => TagsChevronDownFill,
  TagsChevronLeftFill: () => TagsChevronLeftFill,
  TagsChevronRightFill: () => TagsChevronRightFill,
  TagsChevronUpFill: () => TagsChevronUpFill,
  TerminalRectangleFill: () => TerminalRectangleFill,
  TextTSquareFill: () => TextTSquareFill,
  ThumbsDownFill: () => ThumbsDownFill,
  ThumbsUpFill: () => ThumbsUpFill,
  TrashFill: () => TrashFill,
  UnmuteFill: () => UnmuteFill,
  VerifiedFill: () => VerifiedFill,
  VersionsFill: () => VersionsFill,
  VmFill: () => VmFill,
  WindowFill: () => WindowFill,
  WindowsFill: () => WindowsFill,
  XCircleFill: () => XCircleFill,
  YarnFill: () => YarnFill,
  ZipperFill: () => ZipperFill,
  ZoomInFill: () => ZoomInFill,
  ZoomOutFill: () => ZoomOutFill
});
var AlarmClockFill = /* @__PURE__ */ createFillIcon("alarm-clock", "0 0 300 300", "currentColor", '<path d="M150 49Q182 49 209.5 65Q237 81 253.5 108.5Q270 136 270 169Q270 204 250 234L285 268Q288 272 288 276.5Q288 281 284.5 284.5Q281 288 276.5 288Q272 288 268 285L236 252Q219 269 197 278.5Q175 288 150 288Q125 288 103 278.5Q81 269 64 252L32 285Q28 288 23.5 288Q19 288 15.5 284.5Q12 281 12 276.5Q12 272 15 268L50 234Q30 204 30 169Q30 136 46.5 108.5Q63 81 90.5 65Q118 49 150 49ZM150 105Q145 105 141.5 108.5Q138 112 138 117V157H98Q94 157 90.5 160.5Q87 164 87 169Q87 174 90.5 177Q94 180 98 180H150Q155 180 158.5 177Q162 174 162 169V117Q162 112 158.5 108.5Q155 105 150 105ZM61 7Q75 7 87 14Q99 21 107 32Q80 41 59 58.5Q38 76 24 100Q16 93 11.5 82.5Q7 72 7 61Q7 39 23 23Q39 7 61 7ZM239 7Q261 7 277 23Q293 39 293 61Q293 72 288.5 82.5Q284 93 276 100Q262 76 241 58.5Q220 41 193 32Q201 21 213 14Q225 7 239 7Z"/>');
var ArrowBlockDownFill = /* @__PURE__ */ createFillIcon("arrow-block-down", "0 0 300 300", "currentColor", '<path d="M197 16Q202 16 205.5 19.5Q209 23 209 28V148H262Q266 148 269 150Q272 152 273.5 155Q275 158 274 161.5Q273 165 271 168L156 282Q153 284 149 283.5Q145 283 142 280L29 168Q27 165 26 161.5Q25 158 26.5 155Q28 152 31 150Q34 148 37 148H91V28Q91 23 94.5 19.5Q98 16 103 16Z"/>');
var ArrowBlockLeftFill = /* @__PURE__ */ createFillIcon("arrow-block-left", "0 0 300 300", "currentColor", '<path d="M132 29Q135 27 138.5 26Q142 25 145 26.5Q148 28 150 31Q152 34 152 37V91H272Q277 91 280.5 94.5Q284 98 284 103V197Q284 202 280.5 205.5Q277 209 272 209H152V262Q152 266 150 269Q148 272 145 273.5Q142 275 138.5 274Q135 273 132 271L18 156Q16 153 16.5 149Q17 145 20 142Z"/>');
var ArrowBlockLineDownFill = /* @__PURE__ */ createFillIcon("arrow-block-line-down", "0 0 300 300", "currentColor", '<path d="M197 73Q202 73 205.5 76.5Q209 80 209 84V148H263Q266 148 269 150Q272 152 273.5 155Q275 158 274 161.5Q273 165 271 168L156 282Q153 284 149 283.5Q145 283 142 280L29 168Q27 165 26 161.5Q25 158 26.5 155Q28 152 31 150Q34 148 38 148H91V84Q91 80 94.5 76.5Q98 73 103 73ZM197 16Q202 16 205.5 19.5Q209 23 209 28Q209 33 205.5 36.5Q202 40 197 40H103Q98 40 94.5 36.5Q91 33 91 28Q91 23 94.5 19.5Q98 16 103 16Z"/>');
var ArrowBlockLineLeftFill = /* @__PURE__ */ createFillIcon("arrow-block-line-left", "0 0 300 300", "currentColor", '<path d="M132 29Q135 27 138.5 26Q142 25 145 26.5Q148 28 150 31Q152 34 152 37V91H216Q220 91 223.5 94.5Q227 98 227 103V197Q227 202 223.5 205.5Q220 209 216 209H152V262Q152 266 150 269Q148 272 145 273.5Q142 275 138.5 274Q135 273 132 271L18 156Q16 153 16.5 149Q17 145 20 142ZM272 91Q277 91 280.5 94.5Q284 98 284 103V197Q284 202 280.5 205.5Q277 209 272 209Q267 209 263.5 205.5Q260 202 260 197V103Q260 98 263.5 94.5Q267 91 272 91Z"/>');
var ArrowBlockLineRightFill = /* @__PURE__ */ createFillIcon("arrow-block-line-right", "0 0 300 300", "currentColor", '<path d="M155 27Q158 25 161.5 26Q165 27 168 29L282 144Q284 147 283.5 151Q283 155 280 158L168 271Q165 273 161.5 274Q158 275 155 273.5Q152 272 150 269Q148 266 148 262V209H84Q80 209 76.5 205.5Q73 202 73 197V103Q73 98 76.5 94.5Q80 91 84 91H148V37Q148 34 150 31Q152 28 155 27ZM28 91Q33 91 36.5 94.5Q40 98 40 103V197Q40 202 36.5 205.5Q33 209 28 209Q23 209 19.5 205.5Q16 202 16 197V103Q16 98 19.5 94.5Q23 91 28 91Z"/>');
var ArrowBlockLineUpFill = /* @__PURE__ */ createFillIcon("arrow-block-line-up", "0 0 300 300", "currentColor", '<path d="M197 260Q202 260 205.5 263.5Q209 267 209 272Q209 277 205.5 280.5Q202 284 197 284H103Q98 284 94.5 280.5Q91 277 91 272Q91 267 94.5 263.5Q98 260 103 260ZM144 18Q147 16 151 16.5Q155 17 158 20L271 132Q273 135 274 138.5Q275 142 273.5 145Q272 148 269 150Q266 152 262 152H209V216Q209 220 205.5 223.5Q202 227 197 227H103Q98 227 94.5 223.5Q91 220 91 216V152H37Q34 152 31 150Q28 148 26.5 145Q25 142 26 138.5Q27 135 29 132Z"/>');
var ArrowBlockRightFill = /* @__PURE__ */ createFillIcon("arrow-block-right", "0 0 300 300", "currentColor", '<path d="M155 27Q158 25 161.5 26Q165 27 168 29L282 144Q284 147 283.5 151Q283 155 280 158L168 271Q165 273 161.5 274Q158 275 155 273.5Q152 272 150 269Q148 266 148 262V209H28Q23 209 19.5 205.5Q16 202 16 197V103Q16 98 19.5 94.5Q23 91 28 91H148V37Q148 34 150 31Q152 28 155 27Z"/>');
var ArrowBlockUpFill = /* @__PURE__ */ createFillIcon("arrow-block-up", "0 0 300 300", "currentColor", '<path d="M144 18Q147 16 151 16.5Q155 17 158 20L271 132Q273 135 274 138.5Q275 142 273.5 145Q272 148 269 150Q266 152 262 152H209V272Q209 277 205.5 280.5Q202 284 197 284H103Q98 284 94.5 280.5Q91 277 91 272V152H37Q34 152 31 150Q28 148 26.5 145Q25 142 26 138.5Q27 135 29 132Z"/>');
var ArrowCircleDownFill = /* @__PURE__ */ createFillIcon("arrow-circle-down", "0 0 300 300", "currentColor", '<path d="M150 7Q189 7 222 26Q255 45 274 78Q293 111 293 150Q293 189 274 222Q255 255 222 274Q189 293 150 293Q111 293 78 274Q45 255 26 222Q7 189 7 150Q7 111 26 78Q45 45 78 26Q111 7 150 7ZM150 73Q145 73 141.5 76.5Q138 80 138 84V187L102 151Q99 148 94 148Q89 148 85.5 151.5Q82 155 82 159.5Q82 164 85 168L142 224Q145 227 149 227.5Q153 228 156 225L215 168Q218 164 218 159.5Q218 155 214.5 151.5Q211 148 206 148Q201 148 198 151L162 187V84Q162 80 158.5 76.5Q155 73 150 73Z"/>');
var ArrowCircleLeftFill = /* @__PURE__ */ createFillIcon("arrow-circle-left", "0 0 300 300", "currentColor", '<path d="M150 7Q189 7 222 26Q255 45 274 78Q293 111 293 150Q293 189 274 222Q255 255 222 274Q189 293 150 293Q111 293 78 274Q45 255 26 222Q7 189 7 150Q7 111 26 78Q45 45 78 26Q111 7 150 7ZM149 85Q145 82 140.5 82Q136 82 132 85L76 142Q73 145 72.5 149Q72 153 75 156L132 215Q136 218 140.5 218Q145 218 148.5 214.5Q152 211 152 206Q152 201 149 198L113 162H216Q220 162 223.5 158.5Q227 155 227 150Q227 145 223.5 141.5Q220 138 216 138H113L149 102Q152 99 152 94Q152 89 149 85Z"/>');
var ArrowCircleRightFill = /* @__PURE__ */ createFillIcon("arrow-circle-right", "0 0 300 300", "currentColor", '<path d="M150 7Q189 7 222 26Q255 45 274 78Q293 111 293 150Q293 189 274 222Q255 255 222 274Q189 293 150 293Q111 293 78 274Q45 255 26 222Q7 189 7 150Q7 111 26 78Q45 45 78 26Q111 7 150 7ZM168 85Q164 82 159.5 82Q155 82 151.5 85.5Q148 89 148 94Q148 99 151 102L187 138H84Q80 138 76.5 141.5Q73 145 73 150Q73 155 76.5 158.5Q80 162 84 162H187L151 198Q148 201 148 206Q148 211 151.5 214.5Q155 218 159.5 218Q164 218 168 215L224 158Q227 155 227.5 151Q228 147 225 144Z"/>');
var ArrowCircleUpFill = /* @__PURE__ */ createFillIcon("arrow-circle-up", "0 0 300 300", "currentColor", '<path d="M150 7Q189 7 222 26Q255 45 274 78Q293 111 293 150Q293 189 274 222Q255 255 222 274Q189 293 150 293Q111 293 78 274Q45 255 26 222Q7 189 7 150Q7 111 26 78Q45 45 78 26Q111 7 150 7ZM158 76Q155 73 151 72.5Q147 72 144 75L85 132Q82 136 82 140.5Q82 145 85.5 148.5Q89 152 94 152Q99 152 102 149L138 113V216Q138 220 141.5 223.5Q145 227 150 227Q155 227 158.5 223.5Q162 220 162 216V113L198 149Q201 152 206 152Q211 152 214.5 148.5Q218 145 218 140.5Q218 136 215 132Z"/>');
var ArrowSquareDownFill = /* @__PURE__ */ createFillIcon("arrow-square-down", "0 0 300 300", "currentColor", '<path d="M244 16Q260 16 272 28Q284 40 284 56V244Q284 260 272 272Q260 284 244 284H56Q40 284 28 272Q16 260 16 244V56Q16 40 28 28Q40 16 56 16ZM150 82Q145 82 141.5 85.5Q138 89 138 94V178L107 146Q103 143 98.5 143Q94 143 90.5 146.5Q87 150 87 155Q87 160 90 163L142 215Q145 218 149 218Q153 218 156 216L210 163Q213 160 213 155Q213 150 209.5 146.5Q206 143 201.5 143Q197 143 193 146L162 178V94Q162 89 158.5 85.5Q155 82 150 82Z"/>');
var ArrowSquareLeftDownFill = /* @__PURE__ */ createFillIcon("arrow-square-left-down", "0 0 300 300", "currentColor", '<path d="M244 16Q260 16 272 28Q284 40 284 56V244Q284 260 272 272Q260 284 244 284H56Q40 284 28 272Q16 260 16 244V56Q16 40 28 28Q40 16 56 16ZM196 104Q192 101 187.5 101Q183 101 179 104L124 159V112Q124 108 120.5 104.5Q117 101 112.5 101Q108 101 104.5 104.5Q101 108 101 112V187Q101 192 104.5 195.5Q108 199 113 199H188Q192 199 195.5 195.5Q199 192 199 187.5Q199 183 195.5 179.5Q192 176 188 176H141L196 121Q199 117 199 112.5Q199 108 196 104Z"/>');
var ArrowSquareLeftUpFill = /* @__PURE__ */ createFillIcon("arrow-square-left-up", "0 0 300 300", "currentColor", '<path d="M244 16Q260 16 272 28Q284 40 284 56V244Q284 260 272 272Q260 284 244 284H56Q40 284 28 272Q16 260 16 244V56Q16 40 28 28Q40 16 56 16ZM113 101Q108 101 104.5 104.5Q101 108 101 112V187Q101 192 104.5 195.5Q108 199 112.5 199Q117 199 120.5 195.5Q124 192 124 188V141L179 196Q183 199 187.5 199Q192 199 195.5 195.5Q199 192 199 187.5Q199 183 196 179L141 124H188Q192 124 195.5 120.5Q199 117 199 112.5Q199 108 195.5 104.5Q192 101 188 101Z"/>');
var ArrowSquareLeftFill = /* @__PURE__ */ createFillIcon("arrow-square-left", "0 0 300 300", "currentColor", '<path d="M244 16Q260 16 272 28Q284 40 284 56V244Q284 260 272 272Q260 284 244 284H56Q40 284 28 272Q16 260 16 244V56Q16 40 28 28Q40 16 56 16ZM154 90Q150 87 145 87Q140 87 137 90L85 142Q82 145 82 149Q82 153 84 156L137 210Q140 213 145 213Q150 213 153.5 209.5Q157 206 157 201.5Q157 197 154 193L122 162H206Q211 162 214.5 158.5Q218 155 218 150Q218 145 214.5 141.5Q211 138 206 138H122L154 107Q157 103 157 98.5Q157 94 154 90Z"/>');
var ArrowSquareRightDownFill = /* @__PURE__ */ createFillIcon("arrow-square-right-down", "0 0 300 300", "currentColor", '<path d="M244 16Q260 16 272 28Q284 40 284 56V244Q284 260 272 272Q260 284 244 284H56Q40 284 28 272Q16 260 16 244V56Q16 40 28 28Q40 16 56 16ZM188 101Q183 101 179.5 104.5Q176 108 176 112V159L121 104Q117 101 112.5 101Q108 101 104.5 104.5Q101 108 101 112.5Q101 117 104 121L159 176H113Q108 176 104.5 179.5Q101 183 101 187.5Q101 192 104.5 195.5Q108 199 113 199H188Q192 199 195.5 195.5Q199 192 199 188V112Q199 108 195.5 104.5Q192 101 188 101Z"/>');
var ArrowSquareRightUpFill = /* @__PURE__ */ createFillIcon("arrow-square-right-up", "0 0 300 300", "currentColor", '<path d="M244 16Q260 16 272 28Q284 40 284 56V244Q284 260 272 272Q260 284 244 284H56Q40 284 28 272Q16 260 16 244V56Q16 40 28 28Q40 16 56 16ZM113 101Q108 101 104.5 104.5Q101 108 101 112.5Q101 117 104.5 120.5Q108 124 113 124H159L104 179Q101 183 101 187.5Q101 192 104.5 195.5Q108 199 112.5 199Q117 199 121 196L176 141V187Q176 192 179.5 195.5Q183 199 187.5 199Q192 199 195.5 195.5Q199 192 199 188V112Q199 108 195.5 104.5Q192 101 188 101Z"/>');
var ArrowSquareRightFill = /* @__PURE__ */ createFillIcon("arrow-square-right", "0 0 300 300", "currentColor", '<path d="M244 16Q260 16 272 28Q284 40 284 56V244Q284 260 272 272Q260 284 244 284H56Q40 284 28 272Q16 260 16 244V56Q16 40 28 28Q40 16 56 16ZM163 90Q160 87 155 87Q150 87 146.5 90.5Q143 94 143 98.5Q143 103 146 107L178 138H94Q89 138 85.5 141.5Q82 145 82 150Q82 155 85.5 158.5Q89 162 94 162H178L146 193Q143 197 143 201.5Q143 206 146.5 209.5Q150 213 155 213Q160 213 163 210L215 158Q218 155 218 151Q218 147 216 144Z"/>');
var ArrowSquareUpFill = /* @__PURE__ */ createFillIcon("arrow-square-up", "0 0 300 300", "currentColor", '<path d="M244 16Q260 16 272 28Q284 40 284 56V244Q284 260 272 272Q260 284 244 284H56Q40 284 28 272Q16 260 16 244V56Q16 40 28 28Q40 16 56 16ZM158 85Q155 82 151 82Q147 82 144 84L90 137Q87 140 87 145Q87 150 90.5 153.5Q94 157 98.5 157Q103 157 107 154L138 122V206Q138 211 141.5 214.5Q145 218 150 218Q155 218 158.5 214.5Q162 211 162 206V122L193 154Q197 157 201.5 157Q206 157 209.5 153.5Q213 150 213 145Q213 140 210 137Z"/>');
var AtomFill = /* @__PURE__ */ createFillIcon("atom", "0 0 300 300", "currentColor", '<path d="M258 171Q265 183 269 193Q280 216 280 235Q281 257 269 269Q257 281 235 280Q216 280 193 269Q183 265 171 258Q196 240 218 218Q240 196 258 171ZM42 171Q60 195 82 217.5Q104 240 129 258Q117 265 107 269Q84 280 65 280Q43 281 31 268.5Q19 256 20 235Q20 216 31 193Q35 182 42 171ZM150 55Q177 74 201 99L218 116L216 114Q232 132 245 150Q226 177 201.5 201.5Q177 226 150 245Q123 226 98.5 201.5Q74 177 55 150Q74 123 98.5 98.5Q123 74 150 55ZM150 131Q142 131 136.5 136.5Q131 142 131 150Q131 158 136.5 163.5Q142 169 150 169Q158 169 163.5 163.5Q169 158 169 150Q169 142 163.5 136.5Q158 131 150 131ZM65 20Q84 20 107 31Q117 35 129 42Q108 57 88 76L82 82Q60 105 42 129Q35 117 31 107Q20 84 20 65Q19 43 31 31Q43 19 65 20ZM235 20Q257 19 269 31Q281 43 280 65Q280 84 269 107Q265 117 258 129Q240 104 217.5 82Q195 60 171 42Q182 35 193 31Q216 20 235 20Z"/>');
var BoardKanbanFill = /* @__PURE__ */ createFillIcon("board-kanban", "0 0 300 300", "currentColor", '<path d="M244 16Q260 16 272 28Q284 40 284 56V244Q284 260 272 272Q260 284 244 284H56Q40 284 28 272Q16 260 16 244V56Q16 40 28 28Q40 16 56 16ZM89 73Q84 73 80.5 76.5Q77 80 77 84V216Q77 220 80.5 223.5Q84 227 89 227Q94 227 97.5 223.5Q101 220 101 216V84Q101 80 97.5 76.5Q94 73 89 73ZM211 73Q206 73 202.5 76.5Q199 80 199 84V178Q199 183 202.5 186.5Q206 190 211 190Q216 190 219.5 186.5Q223 183 223 178V84Q223 80 219.5 76.5Q216 73 211 73ZM150 73Q145 73 141.5 76.5Q138 80 138 84V131Q138 136 141.5 139.5Q145 143 150 143Q155 143 158.5 139.5Q162 136 162 131V84Q162 80 158.5 76.5Q155 73 150 73Z"/>');
var BookOpenFill = /* @__PURE__ */ createFillIcon("book-open", "0 0 300 300", "currentColor", '<path d="M73 26Q90 26 105.5 34.5Q121 43 129.5 58.5Q138 74 138 91V266L132 255Q124 242 111 234.5Q98 227 83 227Q66 227 52 237Q38 247 31 263L30 267Q28 271 24.5 273Q21 275 16.5 274Q12 273 9.5 270Q7 267 7 262V91Q7 74 16 58.5Q25 43 40 34.5Q55 26 73 26ZM227 26Q245 26 260 34.5Q275 43 284 58.5Q293 74 293 91V262Q293 267 290.5 270Q288 273 283.5 274Q279 275 275.5 273Q272 271 270 267L269 263Q262 247 248 237Q234 227 217.5 227Q201 227 187.5 235Q174 243 167 257L162 266V91Q162 74 170.5 58.5Q179 43 194 34.5Q209 26 227 26Z"/>');
var BookmarkFill = /* @__PURE__ */ createFillIcon("bookmark", "0 0 300 300", "currentColor", '<path d="M230 16Q242 16 251 25Q260 34 260 47V264Q260 272 254.5 277.5Q249 283 241.5 283Q234 283 228 278L150 204L72 278Q66 283 58.5 283Q51 283 45.5 277.5Q40 272 40 264V47Q40 34 49 25Q58 16 70 16Z"/>');
var BowtieFill = /* @__PURE__ */ createFillIcon("bowtie", "0 0 300 300", "currentColor", '<path d="M7 89Q7 80 13 73Q19 66 28 64Q37 62 45 67L106 100Q96 112 96 127V173Q96 188 106 200L45 233Q37 238 28 236Q19 234 13 227Q7 220 7 211ZM255 67Q263 62 272 64Q281 66 287 73Q293 80 293 89V211Q293 220 287 227Q281 234 272 236Q263 238 255 233L194 200Q204 188 204 173V127Q204 112 194 100ZM164 110Q171 110 175.5 115Q180 120 180 127V173Q180 180 175.5 185Q171 190 164 190H136Q129 190 124.5 185Q120 180 120 173V127Q120 120 124.5 115Q129 110 136 110Z"/>');
var BrowserFill = /* @__PURE__ */ createFillIcon("browser", "0 0 300 300", "currentColor", '<path d="M293 234Q293 247 284 256Q275 265 263 265H38Q25 265 16 256Q7 247 7 234V115H293ZM263 35Q275 35 284 44Q293 53 293 66V91H7V66Q7 53 16 44Q25 35 38 35Z"/>');
var BrowsersFill = /* @__PURE__ */ createFillIcon("browsers", "0 0 300 300", "currentColor", '<path d="M237 244Q237 252 230.5 258.5Q224 265 216 265H28Q19 265 13 258.5Q7 252 7 244V162H237ZM272 35Q281 35 287 41.5Q293 48 293 56V197Q293 202 289.5 205.5Q286 209 281 209Q276 209 273 205.5Q270 202 270 197V59H75Q70 59 66.5 55.5Q63 52 63 47Q63 42 66.5 38.5Q70 35 75 35ZM216 91Q224 91 230.5 97.5Q237 104 237 112V138H7V112Q7 104 13 97.5Q19 91 28 91Z"/>');
var BugFill = /* @__PURE__ */ createFillIcon("bug", "0 0 300 300", "currentColor", '<path d="M179 10Q183 7 187.5 7Q192 7 195.5 10.5Q199 14 199 19Q199 24 196 27L175 48Q204 55 226 77L268 34Q272 30 276.5 30Q281 30 284.5 33.5Q288 37 288 42Q288 47 285 50L240 95Q255 119 255 148H281Q286 148 289.5 151.5Q293 155 293 159.5Q293 164 289.5 167.5Q286 171 281 171H255Q255 199 240 224L285 268Q288 272 288 276.5Q288 281 284.5 284.5Q281 288 276.5 288Q272 288 268 285L226 242Q213 255 196.5 263.5Q180 272 162 274V80Q162 75 158.5 71.5Q155 68 150 68Q145 68 141.5 71.5Q138 75 138 80V274Q120 272 103.5 263.5Q87 255 74 242L32 285Q28 288 23.5 288Q19 288 15.5 284.5Q12 281 12 276.5Q12 272 15 268L60 224Q45 199 45 171H19Q14 171 10.5 167.5Q7 164 7 159.5Q7 155 10.5 151.5Q14 148 19 148H45Q45 119 60 95L15 50Q12 47 12 42Q12 37 15.5 33.5Q19 30 23.5 30Q28 30 32 34L74 77Q95 55 125 48L104 27Q101 24 101 19Q101 14 104.5 10.5Q108 7 112.5 7Q117 7 121 10L150 40Z"/>');
var CameraFill = /* @__PURE__ */ createFillIcon("camera", "0 0 300 300", "currentColor", '<path d="M197 26Q204 26 207 32L226 64L267 70Q278 72 285.5 80.5Q293 89 293 101V234Q293 251 281.5 262.5Q270 274 253 274H47Q30 274 18.5 262.5Q7 251 7 234V101Q7 89 14.5 80.5Q22 72 33 70L74 64L94 30Q97 26 103 26ZM150 110Q130 110 115.5 124.5Q101 139 101 159.5Q101 180 115.5 194.5Q130 209 150 209Q170 209 184.5 194.5Q199 180 199 159.5Q199 139 184.5 124.5Q170 110 150 110Z"/>');
var CdFill = /* @__PURE__ */ createFillIcon("cd", "0 0 300 300", "currentColor", '<path d="M150 7Q189 7 222 26Q255 45 274 78Q293 111 293 150Q293 189 274 222Q255 255 222 274Q189 293 150 293Q111 293 78 274Q45 255 26 222Q7 189 7 150Q7 111 26 78Q45 45 78 26Q111 7 150 7ZM150 103Q131 103 117 117Q103 131 103 150Q103 169 117 183Q131 197 150 197Q169 197 183 183Q197 169 197 150Q197 131 183 117Q169 103 150 103Z"/>');
var ChartPieFill = /* @__PURE__ */ createFillIcon("chart-pie", "0 0 300 300", "currentColor", '<path d="M138 150Q138 155 141.5 158.5Q145 162 150 162H292Q290 198 270 228Q250 258 218.5 275.5Q187 293 149 293Q111 293 78 274Q45 255 26 222Q7 189 7 151Q7 113 24.5 81.5Q42 50 72 30Q102 10 138 8ZM162 8Q196 10 225 28Q254 46 272 75Q290 104 292 138H162Z"/>');
var ChatBubbleChevronsLeftRightFill = /* @__PURE__ */ createFillIcon("chat-bubble-chevrons-left-right", "0 0 300 300", "currentColor", '<path d="M155 7Q192 7 224 25.5Q256 44 274.5 76Q293 108 293 145.5Q293 183 274.5 214.5Q256 246 224 265Q192 284 155 284H28Q23 284 19.5 280.5Q16 277 16 272V145Q16 108 35 76Q54 44 85.5 25.5Q117 7 155 7ZM130 114Q127 110 122 110Q117 110 114 114L85 142Q82 145 82 150Q82 155 85 158L114 186Q117 190 122 190Q127 190 130.5 186.5Q134 183 134 178Q134 173 130 170L110 150L130 130Q134 127 134 122Q134 117 130 114ZM186 114Q183 110 178 110Q173 110 169.5 113.5Q166 117 166 122Q166 127 170 130L190 150L170 170Q166 173 166 178Q166 183 169.5 186.5Q173 190 178 190Q183 190 186 186L215 158Q218 155 218 150Q218 145 215 142Z"/>');
var ChatBubbleEllipsisFill = /* @__PURE__ */ createFillIcon("chat-bubble-ellipsis", "0 0 300 300", "currentColor", '<path d="M155 7Q192 7 224 25.5Q256 44 274.5 76Q293 108 293 145.5Q293 183 274.5 214.5Q256 246 224 265Q192 284 155 284H28Q23 284 19.5 280.5Q16 277 16 272V145Q16 108 35 76Q54 44 85.5 25.5Q117 7 155 7ZM98 127Q91 127 85.5 132.5Q80 138 80 145.5Q80 153 85.5 158.5Q91 164 98.5 164Q106 164 111.5 158.5Q117 153 117 145.5Q117 138 111.5 132.5Q106 127 98 127ZM155 127Q147 127 141.5 132.5Q136 138 136 145.5Q136 153 141.5 158.5Q147 164 154.5 164Q162 164 167.5 158.5Q173 153 173 145.5Q173 138 167.5 132.5Q162 127 155 127ZM211 127Q203 127 197.5 132.5Q192 138 192 145.5Q192 153 197.5 158.5Q203 164 211 164Q219 164 224.5 158.5Q230 153 230 145.5Q230 138 224.5 132.5Q219 127 211 127Z"/>');
var ChatBubbleQuestionFill = /* @__PURE__ */ createFillIcon("chat-bubble-question", "0 0 300 300", "currentColor", '<path d="M155 7Q192 7 224 25.5Q256 44 274.5 76Q293 108 293 145.5Q293 183 274.5 214.5Q256 246 224 265Q192 284 155 284H28Q23 284 19.5 280.5Q16 277 16 272V145Q16 108 35 76Q54 44 85.5 25.5Q117 7 155 7ZM155 187Q147 188 141.5 193Q136 198 136 206Q136 214 141.5 219.5Q147 225 154.5 225Q162 225 167.5 219.5Q173 214 173 206Q173 198 167.5 193Q162 188 155 188ZM152 63Q139 63 128 70Q117 77 111 89Q109 93 110.5 97.5Q112 102 116.5 104Q121 106 125.5 104.5Q130 103 132.5 98Q135 93 140.5 90Q146 87 152 87H164Q173 87 179 93Q185 99 185 108Q185 117 179 123Q173 129 164 129H160Q153 129 148 133.5Q143 138 143 145V159Q143 164 146.5 167.5Q150 171 155 171Q160 171 163.5 167.5Q167 164 167 159V152Q184 151 196.5 138.5Q209 126 209 107.5Q209 89 196 76Q183 63 164 63Z"/>');
var ChatBubbleFill = /* @__PURE__ */ createFillIcon("chat-bubble", "0 0 300 300", "currentColor", '<path d="M155 7Q192 7 224 25.5Q256 44 274.5 76Q293 108 293 145.5Q293 183 274.5 214.5Q256 246 224 265Q192 284 155 284H28Q23 284 19.5 280.5Q16 277 16 272V145Q16 108 35 76Q54 44 85.5 25.5Q117 7 155 7Z"/>');
var ChatBubblesFill = /* @__PURE__ */ createFillIcon("chat-bubbles", "0 0 300 300", "currentColor", '<path d="M68 102Q68 107 68 112Q68 144 83 171Q98 198 124 214Q150 230 181 232H198Q186 255 163 269.5Q140 284 113 284H28Q23 284 19.5 280.5Q16 277 16 272V187Q16 160 30.5 137Q45 114 68 102ZM188 16Q214 16 236 29Q258 42 271 64Q284 86 284 113V197Q284 202 280.5 205.5Q277 209 272 209H188Q161 209 139 196Q117 183 104 161Q91 139 91 112.5Q91 86 104 64Q117 42 139 29Q161 16 187 16Z"/>');
var CheckCircleFill = /* @__PURE__ */ createFillIcon("check-circle", "0 0 300 300", "currentColor", '<path d="M150 7Q189 7 222 26Q255 45 274 78Q293 111 293 150Q293 189 274 222Q255 255 222 274Q189 293 150 293Q111 293 78 274Q45 255 26 222Q7 189 7 150Q7 111 26 78Q45 45 78 26Q111 7 150 7ZM224 109Q220 105 215.5 105Q211 105 207 109L136 180L102 146Q99 143 94 143Q89 143 85.5 146.5Q82 150 82 155Q82 160 85 163L121 199Q127 205 136 205Q145 205 151 199L224 125Q227 122 227 117Q227 112 224 109Z"/>');
var CheckSquareFill = /* @__PURE__ */ createFillIcon("check-square", "0 0 300 300", "currentColor", '<path d="M244 16Q260 16 272 28Q284 40 284 56V244Q284 260 272 272Q260 284 244 284H56Q40 284 28 272Q16 260 16 244V56Q16 40 28 28Q40 16 56 16ZM224 104Q220 101 215.5 101Q211 101 207 104L136 176L102 142Q99 138 94 138Q89 138 85.5 141.5Q82 145 82 150Q82 155 85 158L121 194Q127 200 136 200Q145 200 151 194L224 121Q227 117 227 112.5Q227 108 224 104Z"/>');
var ChevronCircleDownFill = /* @__PURE__ */ createFillIcon("chevron-circle-down", "0 0 300 300", "currentColor", '<path d="M150 7Q189 7 222 26Q255 45 274 78Q293 111 293 150Q293 189 274 222Q255 255 222 274Q189 293 150 293Q111 293 78 274Q45 255 26 222Q7 189 7 150Q7 111 26 78Q45 45 78 26Q111 7 150 7ZM205 123Q202 120 197 120Q192 120 189 123L150 162L111 123Q108 120 103 120Q98 120 94.5 123Q91 126 91 131Q91 136 95 140L142 186Q145 189 149 189.5Q153 190 156 188L205 140Q209 136 209 131Q209 126 205 123Z"/>');
var ChevronCircleLeftFill = /* @__PURE__ */ createFillIcon("chevron-circle-left", "0 0 300 300", "currentColor", '<path d="M150 7Q189 7 222 26Q255 45 274 78Q293 111 293 150Q293 189 274 222Q255 255 222 274Q189 293 150 293Q111 293 78 274Q45 255 26 222Q7 189 7 150Q7 111 26 78Q45 45 78 26Q111 7 150 7ZM177 95Q174 91 169 91Q164 91 160 95L114 142Q111 145 110.5 149Q110 153 112 156L160 205Q164 209 169 209Q174 209 177 205.5Q180 202 180 197Q180 192 177 189L138 150L177 111Q180 108 180 103Q180 98 177 95Z"/>');
var ChevronCircleRightFill = /* @__PURE__ */ createFillIcon("chevron-circle-right", "0 0 300 300", "currentColor", '<path d="M150 7Q189 7 222 26Q255 45 274 78Q293 111 293 150Q293 189 274 222Q255 255 222 274Q189 293 150 293Q111 293 78 274Q45 255 26 222Q7 189 7 150Q7 111 26 78Q45 45 78 26Q111 7 150 7ZM140 95Q136 91 131 91Q126 91 123 94.5Q120 98 120 103Q120 108 123 111L162 150L123 189Q120 192 120 197Q120 202 123 205.5Q126 209 131 209Q136 209 140 205L186 158Q189 155 189.5 151Q190 147 188 144Z"/>');
var ChevronCircleUpFill = /* @__PURE__ */ createFillIcon("chevron-circle-up", "0 0 300 300", "currentColor", '<path d="M150 7Q189 7 221.5 26Q254 45 273.5 78Q293 111 293 150Q293 189 273.5 221.5Q254 254 221.5 273.5Q189 293 150 293Q111 293 78 273.5Q45 254 26 221.5Q7 189 7 150Q7 111 26 78Q45 45 78 26Q111 7 150 7ZM158 114Q155 111 151 110.5Q147 110 144 112L95 160Q91 164 91 169Q91 174 94.5 177Q98 180 103 180Q108 180 111 177L150 138L189 177Q192 180 197 180Q202 180 205.5 177Q209 174 209 169Q209 164 205 160Z"/>');
var CircleCircleFill = /* @__PURE__ */ createFillIcon("circle-circle", "0 0 300 300", "currentColor", '<path d="M150 7Q189 7 222 26Q255 45 274 78Q293 111 293 150Q293 189 274 222Q255 255 222 274Q189 293 150 293Q111 293 78 274Q45 255 26 222Q7 189 7 150Q7 111 26 78Q45 45 78 26Q111 7 150 7ZM150 91Q134 91 120.5 99Q107 107 99 120.5Q91 134 91 150Q91 166 99 179.5Q107 193 120.5 201Q134 209 150 209Q166 209 179.5 201Q193 193 201 179.5Q209 166 209 150Q209 134 201 120.5Q193 107 179.5 99Q166 91 150 91Z"/>');
var CircleFill = /* @__PURE__ */ createFillIcon("circle", "0 0 300 300", "currentColor", '<path d="M150 7Q189 7 222 26Q255 45 274 78Q293 111 293 150Q293 189 274 222Q255 255 222 274Q189 293 150 293Q111 293 78 274Q45 255 26 222Q7 189 7 150Q7 111 26 78Q45 45 78 26Q111 7 150 7Z"/>');
var CirclesFill = /* @__PURE__ */ createFillIcon("circles", "0 0 300 300", "currentColor", '<path d="M117 73Q147 73 172.5 87.5Q198 102 212.5 127.5Q227 153 227 183Q227 213 212.5 238Q198 263 172.5 278Q147 293 117 293Q87 293 62 278Q37 263 22 238Q7 213 7 183Q7 153 22 127.5Q37 102 62 87.5Q87 73 117 73ZM128 22Q160 3 197 8Q234 13 260.5 39.5Q287 66 292 103Q297 140 278 172Q276 176 271 177.5Q266 179 262 176.5Q258 174 256.5 169.5Q255 165 258 161Q273 135 269 106Q265 77 244 56Q223 35 194 31Q165 27 139 42Q135 45 130.5 43.5Q126 42 123.5 38Q121 34 122.5 29Q124 24 128 22Z"/>');
var ClockFill = /* @__PURE__ */ createFillIcon("clock", "0 0 300 300", "currentColor", '<path d="M150 7Q189 7 222 26Q255 45 274 78Q293 111 293 150Q293 189 274 222Q255 255 222 274Q189 293 150 293Q111 293 78 274Q45 255 26 222Q7 189 7 150Q7 111 26 78Q45 45 78 26Q111 7 150 7ZM150 63Q145 63 141.5 66.5Q138 70 138 75V138H75Q70 138 66.5 141.5Q63 145 63 150Q63 155 66.5 158.5Q70 162 75 162H150Q155 162 158.5 158.5Q162 155 162 150V75Q162 70 158.5 66.5Q155 63 150 63Z"/>');
var CloneFill = /* @__PURE__ */ createFillIcon("clone", "0 0 300 300", "currentColor", '<path d="M28 91Q33 91 36.5 94.5Q40 98 40 103V253Q40 256 42 258Q44 260 47 260H197Q202 260 205.5 263.5Q209 267 209 272Q209 277 205.5 280.5Q202 284 197 284H47Q34 284 25 275Q16 266 16 253V103Q16 98 19.5 94.5Q23 91 28 91ZM253 16Q266 16 275 25Q284 34 284 47V197Q284 209 275 218Q266 227 253 227H103Q91 227 82 218Q73 209 73 197V47Q73 34 82 25Q91 16 103 16Z"/>');
var CloudFill = /* @__PURE__ */ createFillIcon("cloud", "0 0 300 300", "currentColor", '<path d="M150 36Q174 36 194 47.5Q214 59 225.5 79Q237 99 237 122V138H239Q255 138 268.5 146Q282 154 290 167.5Q298 181 298 197Q298 213 290 226.5Q282 240 268.5 247.5Q255 255 239 255H61Q45 255 31.5 247.5Q18 240 10 226.5Q2 213 2 197Q2 181 10 167.5Q18 154 31.5 146Q45 138 61 138H63V122Q63 99 75 79Q87 59 107 47Q127 35 150 36Z"/>');
var CogFill = /* @__PURE__ */ createFillIcon("cog", "0 0 300 300", "currentColor", '<path d="M166 8Q173 8 179 12.5Q185 17 186 24L191 48Q206 54 218 63L239 56Q247 53 254 56Q261 59 265 65L281 93Q284 100 283 107.5Q282 115 276 120L259 135Q260 142 260 150L259 165L276 180Q282 185 283 192.5Q284 200 281 207L265 235Q261 241 254 244Q247 247 239 244L218 237Q206 246 191 252L187 275Q185 282 179.5 287Q174 292 166 292H134Q126 292 120.5 287Q115 282 113 275L109 252Q94 246 82 237L61 244Q53 247 46 244Q39 241 35 235L19 207Q16 200 17 192.5Q18 185 24 180L41 165L40 150Q40 142 41 134L24 120Q18 115 17 107.5Q16 100 19 93L36 64Q40 58 46 56Q52 54 59 55L82 63Q94 54 109 48L114 24Q116 17 121.5 12.5Q127 8 134 8ZM150 110Q134 110 122 122Q110 134 110 150V154Q112 169 123.5 179.5Q135 190 151 190Q167 190 178.5 178.5Q190 167 190 150V146Q188 131 176.5 120.5Q165 110 150 110Z"/>');
var CollectionPlusFill = /* @__PURE__ */ createFillIcon("collection-plus", "0 0 300 300", "currentColor", '<path d="M234 166Q239 166 242.5 169.5Q246 173 246 178V213H281Q286 213 289.5 216.5Q293 220 293 225Q293 230 289.5 233.5Q286 237 281 237H246V272Q246 277 242.5 280.5Q239 284 234 284Q229 284 226 280.5Q223 277 223 272V237H188Q183 237 179.5 233.5Q176 230 176 225Q176 220 179.5 216.5Q183 213 188 213H223V178Q223 173 226 169.5Q229 166 234 166ZM278 91Q289 91 295 100Q301 109 298 119L277 185H274V178Q274 162 262.5 150Q251 138 234.5 138Q218 138 206 150Q194 162 194 178V185H188Q171 185 159.5 196.5Q148 208 148 224.5Q148 241 159 252.5Q170 264 186 265H70Q60 265 52 259Q44 253 41 243L2 119Q-1 109 5 100Q11 91 22 91ZM253 35Q258 35 261.5 38.5Q265 42 265 47Q265 52 261.5 55.5Q258 59 253 59H47Q42 59 38.5 55.5Q35 52 35 47Q35 42 38.5 38.5Q42 35 47 35Z"/>');
var CollectionFill = /* @__PURE__ */ createFillIcon("collection", "0 0 300 300", "currentColor", '<path d="M278 91Q289 91 295 100Q301 109 298 119L259 243Q256 253 248 259Q240 265 230 265H70Q60 265 52 259Q44 253 41 243L2 119Q-1 109 5 100Q11 91 22 91ZM253 35Q258 35 261.5 38.5Q265 42 265 47Q265 52 261.5 55.5Q258 59 253 59H47Q42 59 38.5 55.5Q35 52 35 47Q35 42 38.5 38.5Q42 35 47 35Z"/>');
var ColorModeFill = /* @__PURE__ */ createFillIcon("color-mode", "0 0 300 300", "currentColor", '<path d="M150 7Q165 7 180 10L194 14L205 18L226 29L240 39L256 54Q273 72 282 95Q290 114 292 134V136Q293 143 293 150L292 161L290 176L287 190L283 201L279 211Q268 234 251 251L247 255L230 268L207 281L180 290Q165 293 150 293Q135 293 120 290L109 287L90 280L66 266L49 251Q38 240 29 226Q22 215 18 205L13 192L10 179L8 167L7 150Q7 143 8 136L10 122L11 115Q14 105 18 95Q25 79 35 65Q41 56 49 49L53 45L65 35L94 19L120 10Q135 7 150 7ZM138 47Q138 40 134 36Q130 32 125 33Q114 35 104 40Q82 49 65 65Q60 70 56 76L51 84Q44 93 40 104Q36 112 34 121L32 132Q30 141 30 149Q30 157 31 164Q32 171 34 177Q36 187 39.5 195.5Q43 204 47 210.5Q51 217 55.5 223.5Q60 230 65 235Q82 251 104 260L109 262Q117 265 125 267Q130 268 134 264Q138 260 138 253Z"/>');
var CompassFill = /* @__PURE__ */ createFillIcon("compass", "0 0 300 300", "currentColor", '<path d="M150 7Q189 7 222 26Q255 45 274 78Q293 111 293 150Q293 189 274 222Q255 255 222 274Q189 293 150 293Q111 293 78 274Q45 255 26 222Q7 189 7 150Q7 111 26 78Q45 45 78 26Q111 7 150 7ZM205 95Q203 92 199.5 91.5Q196 91 193 92L125 118Q122 120 120 123L92 193Q91 196 91.5 199.5Q92 203 94.5 205.5Q97 208 100.5 208.5Q104 209 107 208L175 182Q180 180 182 175L208 107Q209 104 208.5 100.5Q208 97 205 95Z"/>');
var CookieFill = /* @__PURE__ */ createFillIcon("cookie", "0 0 300 300", "currentColor", '<path d="M150 7Q154 7 160.5 7.5Q167 8 170 14Q173 20 169 26Q162 35 162 47Q162 61 172 71.5Q182 82 197 82H206Q211 82 214.5 85.5Q218 89 218 94V103Q218 118 228.5 128Q239 138 253 138Q265 138 274 131Q280 127 286 130Q292 133 293 140V150Q293 189 274 222Q255 255 222 274Q189 293 150 293Q111 293 78 274Q45 255 26 222Q7 189 7 150Q7 111 26 78Q45 45 78 26Q111 7 150 7ZM113 187Q105 187 99.5 192.5Q94 198 94 206Q94 214 99.5 219.5Q105 225 112.5 225Q120 225 125.5 219.5Q131 214 131 206Q131 198 125.5 192.5Q120 187 112 187ZM188 169Q180 169 174.5 174.5Q169 180 169 187.5Q169 195 174.5 200.5Q180 206 187.5 206Q195 206 200.5 200.5Q206 195 206 187.5Q206 180 200.5 174.5Q195 169 187 169ZM113 94Q105 94 99.5 99.5Q94 105 94 112.5Q94 120 99.5 125.5Q105 131 112.5 131Q120 131 125.5 125.5Q131 120 131 112.5Q131 105 125.5 99.5Q120 94 112 94Z"/>');
var CopyFill = /* @__PURE__ */ createFillIcon("copy", "0 0 300 300", "currentColor", '<path d="M28 91Q33 91 36.5 94.5Q40 98 40 103V253Q40 256 42 258Q44 260 47 260H197Q202 260 205.5 263.5Q209 267 209 272Q209 277 205.5 280.5Q202 284 197 284H47Q34 284 25 275Q16 266 16 253V103Q16 98 19.5 94.5Q23 91 28 91ZM253 16Q266 16 275 25Q284 34 284 47V197Q284 209 275 218Q266 227 253 227H103Q91 227 82 218Q73 209 73 197V47Q73 34 82 25Q91 16 103 16Z"/>');
var CreditCardFill = /* @__PURE__ */ createFillIcon("credit-card", "0 0 300 300", "currentColor", '<path d="M293 234Q293 247 284 256Q275 265 263 265H38Q25 265 16 256Q7 247 7 234V115H293ZM169 185Q164 185 160.5 188.5Q157 192 157 197Q157 202 160.5 205.5Q164 209 169 209H225Q230 209 233.5 205.5Q237 202 237 197Q237 192 233.5 188.5Q230 185 225 185ZM263 35Q275 35 284 44Q293 53 293 66V91H7V66Q7 53 16 44Q25 35 38 35Z"/>');
var CrownFill = /* @__PURE__ */ createFillIcon("crown", "0 0 300 300", "currentColor", '<path d="M255 262Q255 267 252 270.5Q249 274 244 274H56Q51 274 48 270.5Q45 267 45 262V218H255ZM137 14Q142 8 150 8Q158 8 163 14L207 97L272 65Q278 62 284.5 64Q291 66 294 72Q297 78 295 84L260 195H40L5 84Q3 78 6 72Q9 66 15.5 64Q22 62 28 65L93 97Z"/>');
var CubeNodesFill = /* @__PURE__ */ createFillIcon("cube-nodes", "0 0 300 300", "currentColor", '<path d="M150 12Q168 12 181.5 25Q195 38 195 56Q195 71 185.5 83Q176 95 162 99V167L220 200Q233 188 251.5 188Q270 188 283 201Q296 214 296 232.5Q296 251 283 264Q270 277 251.5 277Q233 277 220 264Q207 251 207 232Q207 226 208 221L150 187L92 221Q93 227 93 232Q93 251 80 264Q67 277 48.5 277Q30 277 17 264Q4 251 4 232.5Q4 214 17 201Q30 188 48.5 188Q67 188 80 200L138 167V99Q124 95 115 83Q106 71 106 56Q106 38 119 25Q132 12 150 12Z"/>');
var CubeTransparentFill = /* @__PURE__ */ createFillIcon("cube-transparent", "0 0 300 300", "currentColor", '<path d="M140 167Q140 174 140 187Q139 212 139 225V293L135 291L36 234L32 231L91 197Q102 191 123 178ZM160 167Q166 170 177 178Q199 191 209 197L268 231L264 234L165 291L161 293V225Q161 212 160 187ZM79 122Q90 129 112 140L131 150L113 160Q90 172 80 178L21 212V207V93V88ZM279 89Q279 91 279 93V207V212L221 178Q210 172 188 160L169 150L188 140Q210 129 221 122ZM161 7Q163 8 165 9L264 66L268 69L209 103Q199 109 177 123L160 133V113Q161 88 161 75ZM139 75Q139 88 140 113V133L123 122Q102 109 91 103L32 69L36 66L135 9L139 7Z"/>');
var CubeFill = /* @__PURE__ */ createFillIcon("cube", "0 0 300 300", "currentColor", '<path d="M26 92 138 157V293L36 234Q29 229 25 222Q21 215 21 207V89ZM279 207Q279 215 275 222Q271 229 264 234L162 293V157L279 89ZM135 9Q142 5 150 5Q158 5 165 9L268 69L150 136L32 68Z"/>');
var CurrencyEthFill = /* @__PURE__ */ createFillIcon("currency-eth", "0 0 300 300", "currentColor", '<path d="M160 293Q156 298 150 298Q144 298 140 293L39 150L145 203Q150 205 155 203L261 150ZM150 2Q156 2 159 7L256 126L150 179L44 126L142 6Q145 2 150 2Z"/>');
var CursorLogoFill = /* @__PURE__ */ createFillIcon("cursor-logo", "0 0 300 300", "currentColor", '<path d="M135 9Q142 5 150 5Q158 5 165 9L264 66Q271 71 275 78Q279 85 279 93V207Q279 215 275 222Q271 229 264 234L165 291Q158 295 150 295Q142 295 135 291L36 234Q29 229 25 222Q21 215 21 207V93Q21 85 25 78Q29 71 36 66ZM61 88Q57 88 54.5 90Q52 92 51 95.5Q50 99 51 102.5Q52 106 56 107L140 156V253Q140 257 142 259.5Q144 262 147.5 263Q151 264 154 262.5Q157 261 159 258L248 104Q251 98 248 93Q245 88 239 88Z"/>');
var DatabaseFill = /* @__PURE__ */ createFillIcon("database", "0 0 300 300", "currentColor", '<path d="M288 211V213Q288 231 276 245Q264 259 245 268.5Q226 278 201.5 283Q177 288 150 288Q123 288 98.5 283Q74 278 55 268.5Q36 259 24 245Q12 231 12 213V202Q24 214 41 224Q63 236 91.5 242Q120 248 150 248Q180 248 208.5 242Q237 236 259 224Q276 214 288 202ZM288 150Q288 165 277.5 178.5Q267 192 247.5 203Q228 214 202.5 219.5Q177 225 150 225Q123 225 97.5 219.5Q72 214 52.5 203Q33 192 22.5 178.5Q12 165 12 150V139Q24 151 41 160Q63 172 91 178.5Q119 185 150 185Q181 185 209 178.5Q237 172 259 160Q276 151 288 139ZM150 12Q188 12 219.5 22Q251 32 269.5 49Q288 66 288 86.5Q288 107 269.5 124.5Q251 142 219.5 152Q188 162 150 162Q112 162 80.5 152Q49 142 30.5 124.5Q12 107 12 86.5Q12 66 30.5 49Q49 32 80.5 22Q112 12 150 12Z"/>');
var DebugStartFill = /* @__PURE__ */ createFillIcon("debug-start", "0 0 300 300", "currentColor", '<path d="M52 49Q52 37 59 29Q66 21 76.5 18.5Q87 16 97 22L273 124Q283 129 286.5 139.5Q290 150 286.5 160.5Q283 171 273 176L97 278Q87 284 76.5 281.5Q66 279 59 271Q52 263 52 251Z"/>');
var DebugStopFill = /* @__PURE__ */ createFillIcon("debug-stop", "0 0 300 300", "currentColor", '<path d="M150 7Q189 7 222 26Q255 45 274 78Q293 111 293 150Q293 189 274 222Q255 255 222 274Q189 293 150 293Q111 293 78 274Q45 255 26 222Q7 189 7 150Q7 111 26 78Q45 45 78 26Q111 7 150 7ZM110 98Q105 98 101.5 101.5Q98 105 98 110V190Q98 195 101.5 198.5Q105 202 110 202H190Q195 202 198.5 198.5Q202 195 202 190V110Q202 105 198.5 101.5Q195 98 190 98Z"/>');
var DeviceCameraVideoFill = /* @__PURE__ */ createFillIcon("device-camera-video", "0 0 300 300", "currentColor", '<path d="M169 45Q185 45 197 56.5Q209 68 209 84V216Q209 232 197 243.5Q185 255 169 255H47Q30 255 18.5 243.5Q7 232 7 216V84Q7 68 18.5 56.5Q30 45 47 45ZM275 79Q280 75 286.5 78.5Q293 82 293 89V211Q293 218 286.5 221.5Q280 225 275 221L232 191V109Z"/>');
var DeviceCameraFill = /* @__PURE__ */ createFillIcon("device-camera", "0 0 300 300", "currentColor", '<path d="M197 26Q204 26 207 32L226 64L267 70Q278 72 285.5 80.5Q293 89 293 101V234Q293 251 281.5 262.5Q270 274 253 274H47Q30 274 18.5 262.5Q7 251 7 234V101Q7 89 14.5 80.5Q22 72 33 70L74 64L94 30Q97 26 103 26ZM150 110Q130 110 115.5 124.5Q101 139 101 159.5Q101 180 115.5 194.5Q130 209 150 209Q170 209 184.5 194.5Q199 180 199 159.5Q199 139 184.5 124.5Q170 110 150 110Z"/>');
var DiffAddedFill = /* @__PURE__ */ createFillIcon("diff-added", "0 0 300 300", "currentColor", '<path d="M244 16Q260 16 272 28Q284 40 284 56V244Q284 260 272 272Q260 284 244 284H56Q40 284 28 272Q16 260 16 244V56Q16 40 28 28Q40 16 56 16ZM150 82Q145 82 141.5 85.5Q138 89 138 94V138H94Q89 138 85.5 141.5Q82 145 82 150Q82 155 85.5 158.5Q89 162 94 162H138V206Q138 211 141.5 214.5Q145 218 150 218Q155 218 158.5 214.5Q162 211 162 206V162H206Q211 162 214.5 158.5Q218 155 218 150Q218 145 214.5 141.5Q211 138 206 138H162V94Q162 89 158.5 85.5Q155 82 150 82Z"/>');
var DiffIgnoredFill = /* @__PURE__ */ createFillIcon("diff-ignored", "0 0 300 300", "currentColor", '<path d="M244 16Q260 16 272 28Q284 40 284 56V244Q284 260 272 272Q260 284 244 284H56Q40 284 28 272Q16 260 16 244V56Q16 40 28 28Q40 16 56 16ZM111 95Q108 91 103 91Q98 91 94.5 94.5Q91 98 91 103Q91 108 95 111L189 205Q192 209 197 209Q202 209 205.5 205.5Q209 202 209 197Q209 192 205 189Z"/>');
var DiffModifiedFill = /* @__PURE__ */ createFillIcon("diff-modified", "0 0 300 300", "currentColor", '<path d="M244 16Q260 16 272 28Q284 40 284 56V244Q284 260 272 272Q260 284 244 284H56Q40 284 28 272Q16 260 16 244V56Q16 40 28 28Q40 16 56 16ZM150 122Q138 122 130 130Q122 138 122 150Q122 162 130 170Q138 178 150 178Q162 178 170 170Q178 162 178 150Q178 138 170 130Q162 122 150 122Z"/>');
var DiffMultipleFill = /* @__PURE__ */ createFillIcon("diff-multiple", "0 0 300 300", "currentColor", '<path d="M188 63Q200 63 209 72Q218 81 218 94V262Q218 275 209 284Q200 293 188 293H56Q44 293 35 284Q26 275 26 262V148Q26 136 35 127L89 72Q98 63 111 63ZM94 223Q89 223 85.5 226.5Q82 230 82 234.5Q82 239 85.5 242.5Q89 246 94 246H150Q155 246 158.5 242.5Q162 239 162 234.5Q162 230 158.5 226.5Q155 223 150 223ZM244 7Q256 7 265 16Q274 25 274 37V225Q274 230 270.5 233.5Q267 237 262.5 237Q258 237 254.5 233.5Q251 230 251 225V37Q251 35 249 32.5Q247 30 244 30H141Q136 30 132.5 27Q129 24 129 19Q129 14 132.5 10.5Q136 7 141 7ZM122 115Q117 115 113.5 118.5Q110 122 110 127V143H94Q89 143 85.5 146.5Q82 150 82 155Q82 160 85.5 163Q89 166 94 166H110V183Q110 188 113.5 191.5Q117 195 122 195Q127 195 130.5 191.5Q134 188 134 183V166H150Q155 166 158.5 163Q162 160 162 155Q162 150 158.5 146.5Q155 143 150 143H134V127Q134 122 130.5 118.5Q127 115 122 115Z"/>');
var DiffRemovedFill = /* @__PURE__ */ createFillIcon("diff-removed", "0 0 300 300", "currentColor", '<path d="M244 16Q260 16 272 28Q284 40 284 56V244Q284 260 272 272Q260 284 244 284H56Q40 284 28 272Q16 260 16 244V56Q16 40 28 28Q40 16 56 16ZM94 138Q89 138 85.5 141.5Q82 145 82 150Q82 155 85.5 158.5Q89 162 94 162H206Q211 162 214.5 158.5Q218 155 218 150Q218 145 214.5 141.5Q211 138 206 138Z"/>');
var DiffRenamedFill = /* @__PURE__ */ createFillIcon("diff-renamed", "0 0 300 300", "currentColor", '<path d="M244 16Q260 16 272 28Q284 40 284 56V244Q284 260 272 272Q260 284 244 284H56Q40 284 28 272Q16 260 16 244V56Q16 40 28 28Q40 16 56 16ZM163 90Q160 87 155 87Q150 87 146.5 90.5Q143 94 143 98.5Q143 103 146 107L178 138H94Q89 138 85.5 141.5Q82 145 82 150Q82 155 85.5 158.5Q89 162 94 162H178L146 193Q143 197 143 201.5Q143 206 146.5 209.5Q150 213 155 213Q160 213 163 210L215 158Q218 155 218 151Q218 147 216 144Z"/>');
var DiffSingleFill = /* @__PURE__ */ createFillIcon("diff-single", "0 0 300 300", "currentColor", '<path d="M234 7Q247 7 256 16Q265 25 265 37V262Q265 275 256 284Q247 293 234 293H66Q53 293 44 284Q35 275 35 262V102Q35 89 44 80L108 16Q117 7 130 7ZM113 204Q108 204 104.5 207.5Q101 211 101 215.5Q101 220 104.5 223.5Q108 227 113 227H188Q192 227 195.5 223.5Q199 220 199 215.5Q199 211 195.5 207.5Q192 204 188 204ZM150 82Q145 82 141.5 85.5Q138 89 138 94V120H113Q108 120 104.5 123Q101 126 101 131Q101 136 104.5 139.5Q108 143 112 143H138V169Q138 174 141.5 177Q145 180 150 180Q155 180 158.5 177Q162 174 162 169V143H188Q192 143 195.5 139.5Q199 136 199 131Q199 126 195.5 123Q192 120 188 120H162V94Q162 89 158.5 85.5Q155 82 150 82Z"/>');
var DiffFill = /* @__PURE__ */ createFillIcon("diff", "0 0 300 300", "currentColor", '<path d="M129 267Q129 274 124 279Q119 284 112 284H33Q26 284 21 279Q16 274 16 267V96H129ZM284 267Q284 274 279 279Q274 284 267 284H188Q181 284 176 279Q171 274 171 267V190H284ZM267 16Q274 16 279 21Q284 26 284 33V166H171V33Q171 26 176 21Q181 16 187 16ZM113 16Q119 16 124 21Q129 26 129 33V73H16V33Q16 26 21 21Q26 16 33 16Z"/>');
var DisplayFill = /* @__PURE__ */ createFillIcon("display", "0 0 300 300", "currentColor", '<path d="M253 26Q266 26 275 35Q284 44 284 56V178Q284 191 275 200Q266 209 253 209H162V251H216Q220 251 223.5 254.5Q227 258 227 262.5Q227 267 223.5 270.5Q220 274 216 274H84Q80 274 76.5 270.5Q73 267 73 262.5Q73 258 76.5 254.5Q80 251 84 251H138V209H47Q34 209 25 200Q16 191 16 178V56Q16 44 25 35Q34 26 47 26Z"/>');
var DisplaysFill = /* @__PURE__ */ createFillIcon("displays", "0 0 300 300", "currentColor", '<path d="M197 77Q209 77 218 86Q227 95 227 108V192Q227 205 218 214Q209 223 197 223H134V255H169Q174 255 177 258.5Q180 262 180 267Q180 272 177 275.5Q174 279 169 279H75Q70 279 66.5 275.5Q63 272 63 267Q63 262 66.5 258.5Q70 255 75 255H110V223H47Q34 223 25 214Q16 205 16 192V108Q16 95 25 86Q34 77 47 77ZM253 21Q266 21 275 30Q284 39 284 52V155Q284 160 280.5 163Q277 166 272 166Q267 166 263.5 163Q260 160 260 155V52Q260 49 258 47Q256 45 253 45H84Q80 45 76.5 41.5Q73 38 73 33Q73 28 76.5 24.5Q80 21 84 21Z"/>');
var DropFill = /* @__PURE__ */ createFillIcon("drop", "0 0 300 300", "currentColor", '<path d="M136 13Q142 7 150 7Q158 7 164 13L239 111Q260 138 262 172Q264 206 247 235.5Q230 265 199 280Q176 291 150 291Q124 291 101 280Q70 265 53 235.5Q36 206 38 172Q40 138 61 111Z"/>');
var ElephantFill = /* @__PURE__ */ createFillIcon("elephant", "0 0 300 300", "currentColor", '<path d="M131 35Q150 35 163 48Q176 61 176 80V103Q176 118 165.5 128Q155 138 141 138Q136 138 132.5 141.5Q129 145 129 150Q129 155 132.5 158.5Q136 162 141 162Q157 162 170 154Q183 146 191 132.5Q199 119 199 103V80Q199 54 183 35H206Q230 35 250 46.5Q270 58 281.5 78Q293 98 293 122V262Q293 267 289.5 270.5Q286 274 281 274H227Q222 274 218.5 270.5Q215 267 215 263V218H169V262Q169 267 165.5 270.5Q162 274 157 274H103Q98 274 94.5 270.5Q91 267 91 263V194Q91 187 85 182Q79 177 71 178L49 183Q41 185 35.5 191.5Q30 198 30 206V216Q30 226 38 233.5Q46 241 56 241Q61 241 64.5 244.5Q68 248 68 253Q68 258 64.5 261.5Q61 265 56 265Q36 265 21.5 250.5Q7 236 7 216V122Q7 98 18.5 78Q30 58 50 46.5Q70 35 94 35ZM80 94Q74 94 70 98Q66 102 66 108Q66 114 70 118Q74 122 80 122Q86 122 90 118Q94 114 94 108Q94 102 90 98Q86 94 80 94Z"/>');
var ErrorFill = /* @__PURE__ */ createFillIcon("error", "0 0 300 300", "currentColor", '<path d="M150 7Q189 7 222 26Q255 45 274 78Q293 111 293 150Q293 189 274 222Q255 255 222 274Q189 293 150 293Q111 293 78 274Q45 255 26 222Q7 189 7 150Q7 111 26 78Q45 45 78 26Q111 7 150 7ZM205 95Q202 91 197 91Q192 91 189 95L150 133L111 95Q108 91 103 91Q98 91 94.5 94.5Q91 98 91 103Q91 108 95 111L133 150L95 189Q91 192 91 197Q91 202 94.5 205.5Q98 209 103 209Q108 209 111 205L150 167L189 205Q192 209 197 209Q202 209 205.5 205.5Q209 202 209 197Q209 192 205 189L167 150L205 111Q209 108 209 103Q209 98 205 95Z"/>');
var ExclamationCircleFill = /* @__PURE__ */ createFillIcon("exclamation-circle", "0 0 300 300", "currentColor", '<path d="M150 7Q189 7 222 26Q255 45 274 78Q293 111 293 150Q293 189 274 222Q255 255 222 274Q189 293 150 293Q111 293 78 274Q45 255 26 222Q7 189 7 150Q7 111 26 78Q45 45 78 26Q111 7 150 7ZM150 187Q142 188 136.5 193Q131 198 131 206Q131 214 136.5 219.5Q142 225 150 225Q158 225 163.5 219.5Q169 214 169 206Q169 198 163.5 192.5Q158 187 150 187ZM150 73Q145 73 141.5 76.5Q138 80 138 84V141Q138 145 141.5 148.5Q145 152 150 152Q155 152 158.5 148.5Q162 145 162 141V84Q162 80 158.5 76.5Q155 73 150 73Z"/>');
var ExtensionsFill = /* @__PURE__ */ createFillIcon("extensions", "0 0 300 300", "currentColor", '<path d="M91 190Q99 190 104.5 195.5Q110 201 110 209V265Q110 273 104.5 278.5Q99 284 91 284H35Q27 284 21.5 278.5Q16 273 16 265V209Q16 201 21.5 195.5Q27 190 35 190ZM209 190Q216 190 221.5 195.5Q227 201 227 209V265Q227 273 221.5 278.5Q216 284 209 284H152Q145 284 139.5 278.5Q134 273 134 265V209Q134 201 139.5 195.5Q145 190 152 190ZM91 73Q99 73 104.5 78.5Q110 84 110 91V148Q110 155 104.5 160.5Q99 166 91 166H35Q27 166 21.5 160.5Q16 155 16 148V91Q16 84 21.5 78.5Q27 73 35 73ZM251 30Q259 30 264.5 35.5Q270 41 270 49V105Q270 113 264.5 118.5Q259 124 251 124H195Q187 124 181.5 118.5Q176 113 176 105V49Q176 41 181.5 35.5Q187 30 195 30Z"/>');
var EyeFill = /* @__PURE__ */ createFillIcon("eye", "0 0 300 300", "currentColor", '<path d="M63 75Q85 49 117.5 39.5Q150 30 182.5 39.5Q215 49 237 75L292 139Q296 144 296 150Q296 156 292 161L237 225Q215 251 182.5 260.5Q150 270 117.5 260.5Q85 251 63 225L8 161Q4 156 4 150Q4 144 8 139ZM150 101Q130 101 115.5 115.5Q101 130 101 150Q101 170 115.5 184.5Q130 199 150 199Q170 199 184.5 184.5Q199 170 199 150Q199 130 184.5 115.5Q170 101 150 101Z"/>');
var FileTextFill = /* @__PURE__ */ createFillIcon("file-text", "0 0 300 300", "currentColor", '<path d="M234 7Q247 7 256 16Q265 25 265 37V262Q265 275 256 284Q247 293 234 293H66Q53 293 44 284Q35 275 35 262V134H131Q144 134 153 125Q162 116 162 103V7ZM98 223Q94 223 90.5 226.5Q87 230 87 234.5Q87 239 90.5 242.5Q94 246 98 246H202Q206 246 209.5 242.5Q213 239 213 234.5Q213 230 209.5 226.5Q206 223 202 223ZM98 176Q94 176 90.5 179.5Q87 183 87 187.5Q87 192 90.5 195.5Q94 199 98 199H202Q206 199 209.5 195.5Q213 192 213 187.5Q213 183 209.5 179.5Q206 176 202 176ZM138 103Q138 106 136 108Q134 110 131 110H37Q39 104 44 99L127 16Q132 11 138 9Z"/>');
var FileTypeBazelFill = /* @__PURE__ */ createFillIcon("file-type-bazel", "0 0 300 300", "currentColor", '<path d="M138 220V286L96 244V178ZM204 244 162 286V220L204 178ZM73 155V220L10 158Q7 155 7 150V89ZM293 150Q293 155 290 158L227 220V155L293 89ZM199 150 150 199 101 150 150 101ZM209 9Q213 7 217 7Q221 7 224 10L281 68L216 133L150 68L84 133L19 68L78 9Q81 7 85.5 7Q90 7 93 10L150 68Z"/>');
var FileTypeBevyFill = /* @__PURE__ */ createFillIcon("file-type-bevy", "0 0 300 300", "currentColor", '<path d="M174 28Q194 12 215 15Q232 17 247 31Q258 29 264 30Q280 30 290 41Q292 43 292.5 46.5Q293 50 292 54Q287 64 275 74L264 84Q266 91 273 103L277 109Q283 120 286 129Q290 142 290 156Q290 190 269 219Q249 246 218 261Q168 282 115 282Q98 282 83 280L71 277Q67 276 65 273Q63 270 63 266Q63 262 65.5 259Q68 256 71 255L101 248Q121 243 133 238Q148 232 155 224Q162 216 160 205Q159 199 145 194.5Q131 190 104.5 190Q78 190 32 194L20 195Q16 196 13 194Q10 192 8.5 189Q7 186 7.5 182.5Q8 179 10 176Q31 151 78 132Q98 125 120 118L111 115Q85 108 62 104Q58 103 55 100Q52 97 52 93Q52 89 54 86Q56 83 59 81Q107 62 155 66V62Q159 40 174 28ZM217 48Q210 48 205 53Q200 58 200 64.5Q200 71 205 76Q210 81 217 81Q224 81 228.5 76Q233 71 233 64.5Q233 58 228.5 53Q224 48 217 48Z"/>');
var FileTypeBicepFill = /* @__PURE__ */ createFillIcon("file-type-bicep", "0 0 300 300", "currentColor", '<path d="M230 171Q242 171 253 176Q264 181 272.5 189.5Q281 198 285 209.5Q289 221 288 233Q287 245 282 256Q277 267 267.5 274.5Q258 282 246.5 285.5Q235 289 223 288L53 269Q34 266 22 251Q10 236 11.5 216.5Q13 197 27.5 184Q42 171 61 171ZM225 211Q217 211 211.5 216.5Q206 222 206 229.5Q206 237 211.5 242.5Q217 248 225 248Q233 248 238.5 242.5Q244 237 244 229.5Q244 222 238.5 216.5Q233 211 225 211ZM61 206Q55 206 51 210Q47 214 47 220Q47 226 51 230Q55 234 61 234Q67 234 71 230Q75 226 75 220Q75 214 71 210Q67 206 61 206ZM170 6Q174 4 179 5Q184 6 186.5 10Q189 14 187.5 19Q186 24 182 26L154 43Q146 47 143.5 55.5Q141 64 145.5 71.5Q150 79 158.5 81.5Q167 84 175 79L203 63Q207 60 212 61.5Q217 63 219 67Q221 71 220 76Q219 81 215 83L186 100Q170 109 151 103L144 148H61H54L120 70Q118 56 123.5 43Q129 30 142 22Z"/>');
var FileTypeBiomejsFill = /* @__PURE__ */ createFillIcon("file-type-biomejs", "0 0 300 300", "currentColor", '<path d="M133 24Q140 16 150 16Q160 16 167 24L290 238Q294 245 292.5 252.5Q291 260 285.5 265Q280 270 272 270H26Q18 270 12 265Q6 260 5 252Q5 223 24 196Q43 169 76 157Q113 143 157 152L143 191Q125 186 110 188Q88 191 79 209Q77 213 78.5 217.5Q80 222 84.5 224.5Q89 227 93.5 225.5Q98 224 100 219Q103 213 113.5 211.5Q124 210 138 213Q146 216 154 212Q162 208 165 200L180 157Q183 148 178.5 140Q174 132 165 130Q114 118 70 134Z"/>');
var FileTypeBowerFill = /* @__PURE__ */ createFillIcon("file-type-bower", "0 0 300 300", "currentColor", '<path d="M118 20Q145 20 164 37Q171 43 175 51Q188 53 209 63L227 73Q231 75 232.5 79Q234 83 232.5 87Q231 91 227 93Q223 95 219 94H211Q205 93 201 93.5Q197 94 193 97L187 100Q181 104 174 112L172 115Q168 121 165 124Q159 129 153 132Q144 136 132 136Q127 136 123.5 139.5Q120 143 120 147.5Q120 152 123.5 155.5Q127 159 132 159Q162 159 181 140Q185 137 191 129L193 127Q197 122 199 120L203 118L235 124Q255 129 268 132L279 136Q284 137 287 139L290 142Q292 144 293 147Q296 160 286 172Q276 184 259 191Q226 204 178 197L199 232Q201 237 200 242Q197 251 190 259Q180 269 165 275Q150 281 132 280L118 279Q112 278 109 272L94 234Q78 236 62.5 231.5Q47 227 35 216Q21 203 13 183.5Q5 164 5 140Q5 108 17 84Q28 62 47 46Q63 33 83 26Q101 20 118 20ZM115 68Q107 68 101 73.5Q95 79 95 87.5Q95 96 101 102Q107 108 115.5 108Q124 108 129.5 102Q135 96 135 87.5Q135 79 129.5 73.5Q124 68 115 68Z"/>');
var FileTypeBunFill = /* @__PURE__ */ createFillIcon("file-type-bun", "0 0 300 300", "currentColor", '<path d="M129 13Q139 7 150 7Q161 7 171 13L242 58Q277 80 290.5 118Q304 156 291.5 194Q279 232 245 256Q202 284 150 284Q98 284 55 256Q21 232 8.5 194Q-4 156 9.5 118Q23 80 58 58ZM180 182Q176 180 171.5 181Q167 182 164.5 186Q162 190 158 192.5Q154 195 150 195Q146 195 142 192.5Q138 190 135.5 186Q133 182 128.5 181Q124 180 120 182Q116 184 114.5 189Q113 194 116 198Q121 207 130 212.5Q139 218 150 218Q161 218 170 212.5Q179 207 184 198Q187 194 185.5 189Q184 184 180 182ZM94 122Q86 122 80.5 127.5Q75 133 75 140.5Q75 148 80.5 153.5Q86 159 94 159Q102 159 107 153.5Q112 148 112 140.5Q112 133 107 127.5Q102 122 94 122ZM206 122Q198 122 193 127.5Q188 133 187.5 140.5Q187 148 192.5 153.5Q198 159 206 159Q214 159 219.5 153.5Q225 148 225 140.5Q225 133 219.5 127.5Q214 122 206 122Z"/>');
var FileTypeClojureFill = /* @__PURE__ */ createFillIcon("file-type-clojure", "0 0 300 300", "currentColor", '<path d="M52 86Q67 86 82 91Q71 103 65.5 118Q60 133 60 150Q60 175 72 195.5Q84 216 104.5 228Q125 240 150 240Q178 240 200 225Q223 236 248 236Q257 236 265 234Q245 262 215 277.5Q185 293 150 293Q111 293 78 274Q45 255 26 222Q7 189 7 150Q7 120 19 92Q35 86 52 86ZM145 166Q156 194 179 212Q165 219 150 219Q131 219 114 209ZM150 7Q189 7 222 26Q255 45 274 78Q293 111 293 150Q293 180 281 208Q265 214 249 214Q233 214 218 209Q229 197 234.5 182Q240 167 240 150Q240 125 228 104.5Q216 84 195.5 72Q175 60 150 60Q122 60 100 75Q77 64 52 64Q43 64 35 66Q55 38 85 22.5Q115 7 150 7ZM150 81Q169 81 184.5 90.5Q200 100 209.5 115.5Q219 131 219 150Q219 164 213.5 177Q208 190 198 199Q174 183 164 156L157 137Q145 107 121 88Q134 81 150 81ZM102 101Q125 116 136 142L98 195Q81 176 81 150Q81 136 86.5 123Q92 110 102 101Z"/>');
var FileTypeCrystalFill = /* @__PURE__ */ createFillIcon("file-type-crystal", "0 0 300 300", "currentColor", '<path d="M103 14Q107 10 112.5 8.5Q118 7 123 9L244 41Q249 43 253 47Q257 51 259 56L291 177Q293 182 291.5 187.5Q290 193 286 197L197 286Q193 290 187.5 291.5Q182 293 177 291L56 259Q51 257 47 253Q43 249 41 244L8 120Q7 112 12 105ZM164 85Q159 80 152 82L47 112Q41 114 39 120.5Q37 127 42 131L118 210Q123 215 129.5 213.5Q136 212 138 205L167 96Q169 90 164 85Z"/>');
var FileTypeDartFill = /* @__PURE__ */ createFillIcon("file-type-dart", "0 0 300 300", "currentColor", '<path d="M227 244V272Q227 277 223.5 280.5Q220 284 216 284H122Q117 284 114 280L77 243L69 86ZM243 77 280 114Q284 117 284 122V216Q284 220 280.5 223.5Q277 227 272 227H244L86 69ZM45 57 52 219 10 177Q4 170 2 160.5Q0 151 4 143L44 54ZM143 4Q151 0 160.5 2Q170 4 177 10L219 52L54 44Z"/>');
var FileTypeDockerFill = /* @__PURE__ */ createFillIcon("file-type-docker", "0 0 300 300", "currentColor", '<path d="M223 113Q227 112 231.5 114.5Q236 117 236 122L244 157L279 150Q284 149 288 151.5Q292 154 293 159Q294 164 291 168Q288 172 284 173L243 181L239 193Q224 235 187.5 260.5Q151 286 107 286Q80 286 57 272.5Q34 259 20.5 236Q7 213 7 186V171Q7 166 10.5 162.5Q14 159 19 159H220L214 126Q213 122 215.5 117.5Q218 113 223 113ZM38 94Q42 94 45.5 97Q49 100 49 105V124Q49 129 45.5 132.5Q42 136 37.5 136Q33 136 29.5 132.5Q26 129 26 124V105Q26 100 29.5 97Q33 94 38 94ZM84 65Q89 65 92.5 68.5Q96 72 96 77V124Q96 129 92.5 132.5Q89 136 84.5 136Q80 136 76.5 132.5Q73 129 73 124V77Q73 72 76.5 68.5Q80 65 84 65ZM131 28Q136 28 139.5 31.5Q143 35 143 40V124Q143 129 139.5 132.5Q136 136 131 136Q126 136 123 132.5Q120 129 120 124V40Q120 35 123 31.5Q126 28 131 28ZM178 94Q183 94 186.5 97Q190 100 190 105V124Q190 129 186.5 132.5Q183 136 178 136Q173 136 169.5 132.5Q166 129 166 124V105Q166 100 169.5 97Q173 94 178 94Z"/>');
var FileTypeElixirFill = /* @__PURE__ */ createFillIcon("file-type-elixir", "0 0 300 300", "currentColor", '<path d="M151 9Q157 5 163 8.5Q169 12 169 19Q169 56 178 77Q182 88 190 97Q194 103 206 114L217 125Q231 140 238 155Q248 175 248 200Q248 225 237 244Q228 261 211 273Q197 283 180 288Q165 293 151 293Q137 293 121 288Q103 283 89 272Q72 259 63 239Q52 218 52 190Q52 158 63 126Q73 99 90 74Q104 53 122 34Q137 19 151 9Z"/>');
var FileTypeEslintFill = /* @__PURE__ */ createFillIcon("file-type-eslint", "0 0 300 300", "currentColor", '<path d="M218 21Q225 21 228 26L296 144Q299 150 296 156L228 274Q225 279 218 279H82Q75 279 72 274L4 156Q1 150 4 144L72 26Q75 21 82 21ZM156 74Q150 71 144 74L87 107Q81 110 81 117V183Q81 190 87 193L144 226Q150 229 156 226L213 193Q219 190 219 183V117Q219 110 213 107ZM195 124V176L150 202L105 176V124L150 98Z"/>');
var FileTypeFSharpFill = /* @__PURE__ */ createFillIcon("file-type-f-sharp", "0 0 300 300", "currentColor", '<path d="M138 70 67 142Q63 145 63 150Q63 155 67 158L138 230V291L6 158Q2 155 2 150Q2 145 6 142L138 9ZM294 142Q298 145 298 150Q298 155 294 158L162 291V220L224 158Q227 155 227 150Q227 145 224 142L162 79V9ZM138 197 92 150 138 103Z"/>');
var FileTypeFirebaseFill = /* @__PURE__ */ createFillIcon("file-type-firebase", "0 0 300 300", "currentColor", '<path d="M145 9Q148 6 153 6.5Q158 7 161 10L190 38Q211 59 224 75Q243 99 253 123Q265 152 265 182Q265 212 253 235Q243 255 224 269Q208 281 187 288Q168 293 150 293Q126 293 104 283Q78 272 61 252Q41 228 35 194Q30 167 36 138Q38 128 41 120L43 113Q46 106 54 105H76Q91 106 102 108Q106 79 116 54Q129 22 145 9Z"/>');
var FileTypeGeckodriverFill = /* @__PURE__ */ createFillIcon("file-type-geckodriver", "0 0 300 300", "currentColor", '<path d="M123 10Q164 2 203 17Q214 8 229 8Q244 8 256 19.5Q268 31 268 47.5Q268 64 256 76Q244 88 227.5 88Q211 88 199.5 76Q188 64 188 48Q188 43 190 37Q159 27 128 33Q90 40 63.5 67.5Q37 95 31.5 133Q26 171 44 205Q62 239 96 256.5Q130 274 168 268Q206 262 233 236Q255 214 264 185H207Q203 197 192.5 205Q182 213 169 213Q152 213 140.5 201Q129 189 129 172.5Q129 156 140.5 144.5Q152 133 169 133Q182 133 192.5 141Q203 149 207 161H279Q284 161 287.5 164.5Q291 168 291 173V176Q282 221 249.5 252.5Q217 284 171.5 291Q126 298 85 277.5Q44 257 23 216Q2 175 8.5 129.5Q15 84 46.5 51Q78 18 123 10Z"/>');
var FileTypeGitMetaFill = /* @__PURE__ */ createFillIcon("file-type-git-meta", "0 0 300 300", "currentColor", '<path d="M128 14Q137 5 150 5Q163 5 172 14L286 128Q295 137 295 150Q295 163 286 172L172 286Q163 295 150 295Q137 295 128 286L14 172Q5 163 5 150Q5 137 14 128L91 52L138 99V206Q138 211 141.5 214.5Q145 218 150 218Q155 218 158.5 214.5Q162 211 162 206V122L198 158Q201 162 206 162Q211 162 214.5 158.5Q218 155 218 150Q218 145 215 142L108 35Z"/>');
var FileTypeGodotFill = /* @__PURE__ */ createFillIcon("file-type-godot", "0 0 300 300", "currentColor", '<path d="M284 212Q284 234 270.5 252Q257 270 236 277L220 281Q186 292 150 292Q114 292 80 281L64 277Q43 270 29.5 252Q16 234 16 212V207L60 211V230Q60 234 62.5 237Q65 240 68 240L120 250Q125 251 129 247.5Q133 244 133 239V226H167V239Q167 244 171 247.5Q175 251 180 250L232 240Q235 240 237.5 237Q240 234 240 230V211L284 207ZM209 12Q214 14 216.5 18Q219 22 218 27L211 49Q219 52 227 56L248 68Q257 72 264 80L276 63Q279 60 284 59Q289 58 293 61Q297 64 297.5 68.5Q298 73 295 77L278 101Q284 114 284 127V185L229 191Q224 191 221.5 194Q219 197 219 202V221L189 226V216Q189 211 186 208Q183 205 178 205H122Q117 205 114 208Q111 211 111 216V226L81 221V202Q81 197 78.5 194Q76 191 71 191L16 185V127Q16 114 22 101L5 77Q2 73 2.5 68.5Q3 64 7 61Q11 58 16 59Q21 60 24 63L36 80Q43 72 52 68L73 56Q81 52 89 49L82 27Q81 22 83.5 18Q86 14 90.5 12.5Q95 11 99.5 13.5Q104 16 105 20L111 42Q150 32 189 42L195 20Q196 16 200.5 13.5Q205 11 209 12ZM150 129Q145 129 141.5 132.5Q138 136 138 141V169Q138 174 141.5 177Q145 180 150 180Q155 180 158.5 177Q162 174 162 169V141Q162 136 158.5 132.5Q155 129 150 129ZM84 127Q77 127 71.5 132.5Q66 138 66 145.5Q66 153 71.5 158.5Q77 164 84.5 164Q92 164 97.5 158.5Q103 153 103 145.5Q103 138 97.5 132.5Q92 127 84 127ZM216 127Q208 127 202.5 132.5Q197 138 197 145.5Q197 153 202.5 158.5Q208 164 215.5 164Q223 164 228.5 158.5Q234 153 234 145.5Q234 138 228.5 132.5Q223 127 216 127Z"/>');
var FileTypeGrailsFill = /* @__PURE__ */ createFillIcon("file-type-grails", "0 0 300 300", "currentColor", '<path d="M253 35Q259 35 262.5 40Q266 45 264 51L257 71Q247 102 220.5 122Q194 142 162 143V241H187Q192 241 195.5 244.5Q199 248 199 253Q199 258 195.5 261.5Q192 265 187 265H112Q108 265 104.5 261.5Q101 258 101 253Q101 248 104.5 244.5Q108 241 112 241H138V143Q106 142 79.5 122Q53 102 43 71L36 51Q34 45 37.5 40Q41 35 47 35ZM9 121Q13 119 17.5 120.5Q22 122 25 126L31 139Q37 152 49 159Q61 166 75 166Q80 166 83.5 169.5Q87 173 87 178V206Q87 211 83.5 214.5Q80 218 75 218Q70 218 66.5 214.5Q63 211 63 206V189Q46 186 32 175.5Q18 165 10 150L4 136Q1 132 2.5 127.5Q4 123 9 121ZM275 126Q278 122 282.5 120.5Q287 119 291.5 121Q296 123 297.5 127.5Q299 132 296 136L290 150Q282 165 268 175.5Q254 186 237 189V206Q237 211 233.5 214.5Q230 218 225 218Q220 218 216.5 214.5Q213 211 213 206V178Q213 173 216.5 169.5Q220 166 225 166Q239 166 251 159Q263 152 269 139Z"/>');
var FileTypeGraphqlFill = /* @__PURE__ */ createFillIcon("file-type-graphql", "0 0 300 300", "currentColor", '<path d="M269 233 161 295Q156 298 150 298Q144 298 139 295L29 232H271ZM140 10 22 214 21 217V90Q21 84 23.5 79Q26 74 31 71L141 8ZM161 9 269 71Q274 74 276.5 79Q279 84 279 90V217L159 8ZM247 208H53L150 40Z"/>');
var FileTypeGroovyFill = /* @__PURE__ */ createFillIcon("file-type-groovy", "0 0 300 300", "currentColor", '<path d="M150 50Q157 50 160 57L189 113H286Q290 113 293 116Q296 119 297 123Q298 127 296.5 130.5Q295 134 291 136L218 170L244 222Q246 225 245.5 228.5Q245 232 242.5 235Q240 238 236 238.5Q232 239 229 238L150 201L71 238Q68 239 64 238.5Q60 238 57.5 235Q55 232 54.5 228.5Q54 225 56 222L82 170L9 136Q5 134 3.5 130.5Q2 127 3 123Q4 119 7 116Q10 113 14 113H111L140 57Q143 50 150 50Z"/>');
var FileTypeGruntFill = /* @__PURE__ */ createFillIcon("file-type-grunt", "0 0 300 300", "currentColor", '<path d="M174 226Q182 226 187.5 231Q193 236 194.5 243.5Q196 251 192 258L177 282Q173 289 165.5 293Q158 297 150 297Q142 297 134.5 293Q127 289 123 282L108 258Q104 251 105.5 243.5Q107 236 112.5 231Q118 226 126 226ZM35 173Q39 173 42 176Q45 179 45 183L47 191Q51 202 57 210Q66 221 78 226L86 228Q81 238 81.5 249Q82 260 88 270L96 282L85 281Q51 275 36 258Q18 238 18 207Q18 198 20 188L23 180Q24 177 27.5 174.5Q31 172 35 173ZM265 173Q269 172 272.5 174.5Q276 177 278 180L280 188Q282 198 282 207Q282 238 264 258Q249 275 215 281L204 282L212 270Q218 260 218.5 249Q219 238 214 228Q218 227 222 226Q234 221 243 210Q249 202 253 191L255 183Q255 179 258 176Q261 173 265 173ZM199 6Q224 -2 253 12Q256 14 258 17Q260 20 260 23.5Q260 27 258 29.5Q256 32 252 34Q248 36 246.5 40Q245 44 245.5 50.5Q246 57 249 63L251 69Q256 77 258 85Q262 103 258 118Q255 129 246 140L235 155Q231 161 231 165V180L230 184Q228 191 223.5 196.5Q219 202 213 204Q204 208 188 204H186Q180 202 174 202H126Q120 202 114 204H112Q96 208 87 204Q81 202 76.5 196.5Q72 191 70 184L68 179V165Q68 161 65 155L54 140Q45 129 42 118Q38 103 42 85Q44 77 49 69L51 63Q54 57 54.5 50.5Q55 44 53.5 40Q52 36 48 34Q44 32 42 29.5Q40 27 40 23.5Q40 20 42 17Q44 14 47 12Q76 -2 101 6Q118 11 128 23L129 25Q139 22 149.5 22Q160 22 171 25L172 23Q182 11 199 6ZM98 97Q94 96 90.5 98Q87 100 85.5 104Q84 108 85.5 112Q87 116 90 118L101 124Q111 131 116 139Q119 143 123.5 144.5Q128 146 132 143.5Q136 141 137.5 136Q139 131 136 127Q128 114 114 105Q109 102 105 99ZM202 97 199 98 195 99Q191 102 186 105Q172 114 164 127Q161 131 162.5 136Q164 141 168 143.5Q172 146 176.5 144.5Q181 143 184 139Q189 131 199 124L210 118Q213 116 214.5 112Q216 108 214.5 104Q213 100 209.5 98Q206 96 202 97Z"/>');
var FileTypeHamlFill = /* @__PURE__ */ createFillIcon("file-type-haml", "0 0 300 300", "currentColor", '<path d="M84 9Q88 8 92 9.5Q96 11 98 15L140 96L220 37Q223 34 228 35Q233 36 236 40L254 63Q257 67 256.5 72Q256 77 252 80L234 94Q224 105 221 112Q216 123 223 138Q227 144 233 149Q237 152 246 156L249 158Q260 163 266 170Q274 179 274 194Q274 205 268 213Q262 221 252 225Q233 234 209 232Q192 231 176 223.5Q160 216 149 202L136 273Q135 279 130.5 283Q126 287 120 288H117Q92 292 70 278Q65 275 63 269.5Q61 264 63 258L96 144L48 39Q46 34 47.5 29.5Q49 25 54 23ZM158 156 156 164 157 165Q161 185 178 197Q192 207 210.5 208.5Q229 210 241 204Q251 200 251 194Q251 188 248.5 185Q246 182 238 179L236 177Q225 172 219 168Q209 160 203 148.5Q197 137 196 125Z"/>');
var FileTypeHandlebarsFill = /* @__PURE__ */ createFillIcon("file-type-handlebars", "0 0 300 300", "currentColor", '<path d="M151 71Q160 58 174 52.5Q188 47 203 50.5Q218 54 229 66L269 111L271 108Q276 101 276 93.5Q276 86 271 79L267 72Q264 68 265 63.5Q266 59 270 56Q274 53 279 54Q284 55 286 59L291 66Q299 79 299 94Q299 109 290 121L289 123Q279 137 262.5 142Q246 147 230 140L162 111V263Q162 267 158.5 270.5Q155 274 150 274Q145 274 141.5 270.5Q138 267 138 263V111L70 140Q54 147 37.5 142Q21 137 11 123L10 121Q1 109 1 94Q1 79 9 66L14 59Q16 55 21 54Q26 53 30 56Q34 59 35 63.5Q36 68 33 72L29 79Q24 86 24 93.5Q24 101 29 108L31 111L71 66Q82 54 97 50.5Q112 47 126 52.5Q140 58 149 71L150 73Z"/>');
var FileTypeIonicFill = /* @__PURE__ */ createFillIcon("file-type-ionic", "0 0 300 300", "currentColor", '<path d="M91 22Q112 12 135 10Q158 8 180 12Q185 13 187.5 17.5Q190 22 189 26.5Q188 31 184 33.5Q180 36 175 35Q136 27 100 43.5Q64 60 45 94.5Q26 129 31.5 168Q37 207 64.5 235.5Q92 264 131.5 270Q171 276 206 258Q241 240 258 204Q275 168 267 129Q266 125 269 121Q272 117 276.5 116Q281 115 285 117.5Q289 120 290 125Q295 147 292 170Q289 193 279 214Q269 235 253 251.5Q237 268 216.5 278.5Q196 289 173.5 293Q151 297 128 293.5Q105 290 84.5 279.5Q64 269 48 252.5Q32 236 21.5 215Q11 194 8 171.5Q5 149 9.5 126Q14 103 25 83Q36 63 53 47.5Q70 32 91 22ZM150 84Q168 84 184 93Q200 102 209 118Q218 134 218 152.5Q218 171 209 186.5Q200 202 184 211Q168 220 150 220Q132 220 116 211Q100 202 91 186.5Q82 171 82 152.5Q82 134 91 118Q100 102 116 93Q132 84 150 84ZM244 30Q255 30 263.5 38.5Q272 47 272 58.5Q272 70 263.5 78.5Q255 87 243.5 86.5Q232 86 224 78Q216 70 216 58.5Q216 47 224 38.5Q232 30 244 30Z"/>');
var FileTypeJuliaFill = /* @__PURE__ */ createFillIcon("file-type-julia", "0 0 300 300", "currentColor", '<path d="M68 159Q85 159 99 167.5Q113 176 121 190Q129 204 129 220.5Q129 237 121 251Q113 265 99 273Q85 281 68 281Q51 281 37 273Q23 265 15 251Q7 237 7 220.5Q7 204 15 190Q23 176 37 167.5Q51 159 68 159ZM232 159Q249 159 263 167.5Q277 176 285 190Q293 204 293 220.5Q293 237 285 251Q277 265 263 273Q249 281 232 281Q215 281 201 273Q187 265 179 251Q171 237 171 220.5Q171 204 179 190Q187 176 201 167.5Q215 159 232 159ZM150 14Q167 14 181 22Q195 30 203 44Q211 58 211 74.5Q211 91 203 105Q195 119 181 127.5Q167 136 150 136Q133 136 119 127.5Q105 119 97 105Q89 91 89 74.5Q89 58 97 44Q105 30 119 22Q133 14 150 14Z"/>');
var FileTypeJupyterFill = /* @__PURE__ */ createFillIcon("file-type-jupyter", "0 0 300 300", "currentColor", '<path d="M38 253Q45 253 50.5 258.5Q56 264 56 272Q56 280 50.5 285.5Q45 291 37.5 291Q30 291 24.5 285.5Q19 280 19 272Q19 264 24.5 258.5Q30 253 38 253ZM253 183Q255 181 259 180.5Q263 180 266 182Q269 184 270 187.5Q271 191 270 195Q256 232 223.5 255Q191 278 150 278Q109 278 76.5 255Q44 232 30 195Q29 191 30 187.5Q31 184 34 182Q37 180 41 180.5Q45 181 47 183Q64 197 91 205.5Q118 214 150 214Q182 214 209 205.5Q236 197 253 183ZM150 22Q191 22 223.5 45Q256 68 270 105Q271 109 270 112.5Q269 116 266 118Q263 120 259 119.5Q255 119 253 117Q236 103 209 94.5Q182 86 150 86Q118 86 91 94.5Q64 103 47 117Q45 119 41 119.5Q37 120 34 118Q31 116 30 112.5Q29 109 30 105Q44 68 76.5 45Q109 22 150 22ZM28 19Q36 19 41.5 24.5Q47 30 47 37.5Q47 45 41.5 50.5Q36 56 28 56Q20 56 14.5 50.5Q9 45 9 37.5Q9 30 14.5 24.5Q20 19 28 19ZM272 9Q280 9 285.5 14.5Q291 20 291 28Q291 36 285.5 41.5Q280 47 272 47Q264 47 258.5 41.5Q253 36 253 28Q253 20 258.5 14.5Q264 9 272 9Z"/>');
var FileTypeKotlinFill = /* @__PURE__ */ createFillIcon("file-type-kotlin", "0 0 300 300", "currentColor", '<path d="M269 21Q276 21 280.5 26Q285 31 285 38Q285 45 280 50L168 150L280 250Q285 255 285 262Q285 269 280.5 274Q276 279 269 279H42Q33 279 27 273Q21 267 21 258V42Q21 33 27 27Q33 21 42 21Z"/>');
var FileTypeLiquidFill = /* @__PURE__ */ createFillIcon("file-type-liquid", "0 0 300 300", "currentColor", '<path d="M134 4Q146 4 154.5 9Q163 14 168 23Q172 30 173 39L187 35V295L27 267Q23 266 20 262.5Q17 259 18 254L41 86Q43 80 49 78L77 69L78 65Q82 53 87 42Q94 27 104 18Q118 5 134 4ZM245 53 246 54Q251 56 251 62L282 265Q283 269 280.5 273Q278 277 274 278L211 294V36ZM144 104Q127 97 110 102Q102 104 95 110Q88 116 85 125Q78 143 88 159Q93 166 106 178L107 179Q118 189 120 193Q121 195 121 197.5Q121 200 119 204Q115 210 106 209Q102 209 98.5 207Q95 205 94 203Q91 198 86.5 197Q82 196 78 198Q74 200 72.5 204.5Q71 209 73 214Q77 222 85.5 226.5Q94 231 104 232.5Q114 234 124 230Q134 226 139.5 216.5Q145 207 145 198.5Q145 190 141 182Q137 174 123 162V161Q111 151 107.5 145.5Q104 140 106.5 133Q109 126 117 124Q125 122 134 126Q139 128 143.5 126Q148 124 150 119.5Q152 115 150 110.5Q148 106 144 104ZM136 28Q120 29 108 53L105 61L151 46Q150 39 148 34Q144 27 136 28Z"/>');
var FileTypeMavenFill = /* @__PURE__ */ createFillIcon("file-type-maven", "0 0 300 300", "currentColor", '<path d="M175 9Q194 0 212 9Q229 17 231 36Q233 49 227 66Q224 76 218 91L217 94Q228 96 234 99Q249 104 256 114Q266 127 259 146Q254 161 237 170Q225 176 206 180L198 182Q207 186 212 191Q217 196 219 202.5Q221 209 218 217Q214 229 198 236Q187 242 170 245Q143 250 120 245Q116 265 113 286Q112 290 108.5 293Q105 296 100 295.5Q95 295 92 291Q89 287 90 282Q93 260 98 238Q71 226 54 206Q44 193 40 180Q36 165 42 153L44 150Q49 142 61 140Q68 140 79 141L82 142L72 126Q63 110 60 98Q55 80 61 67Q65 59 71.5 55Q78 51 86 50Q97 50 111 57L128 66L132 58Q140 43 149 32Q162 16 175 9ZM180 71Q176 68 171 69Q166 70 164 74Q147 97 130 135.5Q113 174 105 206Q104 211 106.5 215Q109 219 113.5 220.5Q118 222 122 219.5Q126 217 128 212Q135 182 151.5 145.5Q168 109 183 87Q186 83 185 78Q184 73 180 71Z"/>');
var FileTypeNpmFill = /* @__PURE__ */ createFillIcon("file-type-npm", "0 0 300 300", "currentColor", '<path d="M272 16Q277 16 280.5 19.5Q284 23 284 28V272Q284 277 280.5 280.5Q277 284 272 284H225Q220 284 216.5 280.5Q213 277 213 272V87H152V272Q152 277 148.5 280.5Q145 284 141 284H28Q23 284 19.5 280.5Q16 277 16 272V28Q16 23 19.5 19.5Q23 16 28 16Z"/>');
var FileTypeOcamlFill = /* @__PURE__ */ createFillIcon("file-type-ocaml", "0 0 300 300", "currentColor", '<path d="M28 193Q52 206 77 208Q70 220 65 237Q60 250 56 266L54 274H23Q19 274 15.5 270.5Q12 267 12 262V210ZM110 207Q114 207 121 216Q128 225 135 243Q141 256 146 271L147 274H78L79 271Q83 257 87 244Q93 228 99 218Q105 208 109 207ZM239 26Q259 26 273.5 40.5Q288 55 288 75V262Q288 267 284.5 270.5Q281 274 277 274H172L169 264Q163 247 157 233Q148 213 139 201L138 200L143 197L147 194Q169 193 181.5 183Q194 173 197 154Q198 147 198 135V132Q209 133 214.5 135.5Q220 138 224.5 136Q229 134 231 129.5Q233 125 231 120.5Q229 116 225 114Q214 109 197 109H188Q184 110 181 112Q178 114 176.5 118Q175 122 175 128L174 146Q174 154 170.5 158Q167 162 156 162Q153 162 148.5 156Q144 150 138 135L129 111Q126 105 123 101Q117 94 109.5 94Q102 94 97 99Q95 101 93 106L88 119Q85 125 83.5 127Q82 129 80 129Q78 129 76.5 127Q75 125 73 119L69 107Q67 102 64 99Q59 94 53 94Q47 94 41 98Q38 101 35 105L26 119Q20 128 17 131Q14 134 13.5 134Q13 134 13 134H12V75Q12 55 26.5 40.5Q41 26 61 26Z"/>');
var FileTypeOdataFill = /* @__PURE__ */ createFillIcon("file-type-odata", "0 0 300 300", "currentColor", '<path d="M253 16Q266 16 275 25Q284 34 284 47V253Q284 266 275 275Q266 284 253 284H47Q34 284 25 275Q16 266 16 253V47Q16 34 25 25Q34 16 47 16ZM100 187Q91 188 84 194.5Q77 201 77 211Q77 221 84 227.5Q91 234 100.5 234Q110 234 117 227.5Q124 221 124 211Q124 201 117 194Q110 187 100 187ZM176 195Q171 195 168 198Q165 201 165 206Q165 211 168 214.5Q171 218 176 218H223Q228 218 231.5 214.5Q235 211 235 206Q235 201 231.5 198Q228 195 223 195ZM77 134Q72 134 68.5 137Q65 140 65 145Q65 150 68.5 153.5Q72 157 77 157H124Q129 157 132 153.5Q135 150 135 145Q135 140 132 137Q129 134 124 134ZM176 134Q171 134 168 137Q165 140 165 145Q165 150 168 153.5Q171 157 176 157H223Q228 157 231.5 153.5Q235 150 235 145Q235 140 231.5 137Q228 134 223 134ZM77 73Q72 73 68.5 76.5Q65 80 65 84.5Q65 89 68.5 92.5Q72 96 77 96H124Q129 96 132 92.5Q135 89 135 84.5Q135 80 132 76.5Q129 73 124 73ZM176 73Q171 73 168 76.5Q165 80 165 84.5Q165 89 168 92.5Q171 96 176 96H223Q228 96 231.5 92.5Q235 89 235 84.5Q235 80 231.5 76.5Q228 73 223 73Z"/>');
var FileTypePerlFill = /* @__PURE__ */ createFillIcon("file-type-perl", "0 0 300 300", "currentColor", '<path d="M222 14Q224 14 226 15L230 17Q232 19 234 22L235 26Q235 29 235 33Q235 37 234 44L232 52Q247 68 262 96Q270 111 283 142L288 153Q289 155 289 158V282Q289 287 285.5 290.5Q282 294 277 294H218Q213 294 210 290L218 282L209 290L204 283Q197 274 191 262Q173 225 165 176Q161 155 156 150Q154 147 144 147Q119 147 94 138Q86 135 79 132Q68 137 62 139Q50 143 43.5 142.5Q37 142 32.5 138Q28 134 27 127Q27 125 27 121L25 120Q15 116 14 105Q13 99 16 91Q18 85 22 77L25 73Q35 58 53 51Q71 44 93 44H112Q120 44 126 42Q129 41 136 38L137 37Q146 33 152 31Q162 29 175 30H188L201 22Q208 18 212 17L218 15ZM161 64Q155 64 151 68Q147 72 147 77.5Q147 83 151 87.5Q155 92 161 92Q167 92 171 87.5Q175 83 175 77.5Q175 72 171 68Q167 64 161 64Z"/>');
var FileTypePlatformioFill = /* @__PURE__ */ createFillIcon("file-type-platformio", "0 0 300 300", "currentColor", '<path d="M208 7Q213 8 216 12Q219 16 218 21L210 65Q236 75 252 92Q275 117 275 155Q275 182 258 210Q245 233 222 255Q203 273 182 285Q173 291 164.5 294.5Q156 298 150 298Q144 298 135.5 294.5Q127 291 117 286Q97 273 78 255Q55 234 42 210Q26 182 25 155Q25 117 49 93Q64 76 90 66L82 21Q81 16 84 12Q87 8 92 7Q97 6 101 9Q105 12 105 17L112 59Q129 55 146 55H150Q166 54 185 58L188 59L195 17Q195 12 199 9Q203 6 208 7ZM105 236Q108 237 110 238ZM132 235Q131 236 130 237L135 234ZM53 205Q66 219 83 228L69 219Q60 213 53 205ZM150 215Q149 217 148 219ZM93 120Q79 113 68.5 115Q58 117 54 125Q48 140 53.5 159Q59 178 74 193Q91 209 115 215Q120 216 124.5 212Q129 208 129 202V176Q129 157 118.5 142Q108 127 93 120ZM233 115Q221 113 206.5 120Q192 127 181.5 142Q171 157 171 176V202Q171 208 175.5 212Q180 216 185 215Q209 209 226 193Q241 178 246.5 159Q252 140 246 125Q242 117 233 115ZM58 94Q58 94 58 94L59 93Z"/>');
var FileTypePowershellFill = /* @__PURE__ */ createFillIcon("file-type-powershell", "0 0 300 300", "currentColor", '<path d="M274 30Q286 30 293.5 39.5Q301 49 299 61L262 249Q260 258 253 264Q246 270 237 270H26Q14 270 6.5 260.5Q-1 251 1 239L38 51Q40 42 47 36Q54 30 63 30ZM164 185Q159 185 155.5 188.5Q152 192 152 197Q152 202 155.5 205.5Q159 209 164 209H206Q211 209 214.5 205.5Q218 202 218 197Q218 192 214.5 188.5Q211 185 206 185ZM110 96Q107 92 102 91.5Q97 91 93 94Q89 97 88.5 101.5Q88 106 91 110L118 147L72 188Q68 191 68 196Q68 201 71 204.5Q74 208 79 208.5Q84 209 87 206L142 157Q145 154 145.5 149.5Q146 145 143 141Z"/>');
var FileTypePrettierFill = /* @__PURE__ */ createFillIcon("file-type-prettier", "0 0 300 300", "currentColor", '<path d="M98 253Q106 253 111.5 258.5Q117 264 117 272Q117 280 111.5 285.5Q106 291 98 291H52Q44 291 38.5 285.5Q33 280 33 272Q33 264 38.5 258.5Q44 253 52 253ZM211 172Q219 172 224.5 177.5Q230 183 230 190.5Q230 198 224.5 203.5Q219 209 211 209H52Q44 209 38.5 203.5Q33 198 33 190.5Q33 183 38.5 177.5Q44 172 52 172ZM98 91Q106 91 111.5 96.5Q117 102 117 109.5Q117 117 111.5 122.5Q106 128 98 128H52Q44 128 38.5 122.5Q33 117 33 109.5Q33 102 38.5 96.5Q44 91 52 91ZM248 91Q256 91 261.5 96.5Q267 102 267 109.5Q267 117 261.5 122.5Q256 128 248 128H202Q194 128 188.5 122.5Q183 117 183 109.5Q183 102 188.5 96.5Q194 91 202 91ZM211 9Q219 9 224.5 14.5Q230 20 230 28Q230 36 224.5 41.5Q219 47 211 47H52Q44 47 38.5 41.5Q33 36 33 28Q33 20 38.5 14.5Q44 9 52 9Z"/>');
var FileTypePrismaFill = /* @__PURE__ */ createFillIcon("file-type-prisma", "0 0 300 300", "currentColor", '<path d="M150 2Q150 2 150 2L154 3L159 7L268 229Q271 234 269 239Q267 244 262 245L107 297H99L93 292L32 194Q28 187 32 181L141 6L144 4ZM118 269 241 227 155 52Z"/>');
var FileTypePrologFill = /* @__PURE__ */ createFillIcon("file-type-prolog", "0 0 300 300", "currentColor", '<path d="M94 237Q102 237 109 240Q116 243 122 248.5Q128 254 131 261.5Q134 269 134 277Q134 281 130.5 284.5Q127 288 122 288Q117 288 113.5 284.5Q110 281 110 277Q110 273 109 270Q108 267 105.5 265Q103 263 100 261.5Q97 260 93.5 260Q90 260 87 261.5Q84 263 82 265Q80 267 78.5 270Q77 273 77 277Q77 281 73.5 284.5Q70 288 65.5 288Q61 288 57.5 284.5Q54 281 54 277Q54 269 57 261.5Q60 254 65.5 248.5Q71 243 78.5 240Q86 237 94 237ZM206 237Q214 237 221.5 240Q229 243 234.5 248.5Q240 254 243 261.5Q246 269 246 277Q246 281 242.5 284.5Q239 288 234.5 288Q230 288 226.5 284.5Q223 281 223 277Q223 273 221.5 270Q220 267 218 265Q216 263 213 261.5Q210 260 206.5 260Q203 260 200 261.5Q197 263 194.5 265Q192 267 191 270Q190 273 190 277Q190 281 186.5 284.5Q183 288 178 288Q173 288 169.5 284.5Q166 281 166 277Q166 269 169 261.5Q172 254 178 248.5Q184 243 191 240Q198 237 206 237ZM150 7Q194 7 230 31L233 26Q243 13 259 9Q264 7 268 9.5Q272 12 273.5 17Q275 22 272.5 26Q270 30 265 31Q257 34 251 41Q249 43 248 46Q269 66 281 93Q293 120 293 150Q293 176 284 199.5Q275 223 259 242Q256 238 253 234L249 230Q242 223 233 219L228 217Q219 214 209 213H206Q195 213 185 217L182 218Q172 222 164 230L161 232Q155 239 150 248Q146 240 141 234L136 230Q129 223 121 219L115 217Q106 214 97 213H94Q83 213 72 217L70 218Q59 222 51 230L49 232Q44 236 41 242Q25 223 16 199.5Q7 176 7 150Q7 120 19 93Q31 66 52 46Q51 43 49 41Q43 34 35 31Q30 30 27.5 26Q25 22 26.5 17Q28 12 32 9.5Q36 7 41 9Q57 13 67 26L70 31Q106 7 150 7ZM150 155Q138 173 118 182L143 208Q146 211 150 211Q154 211 157 208L182 182Q162 173 150 155ZM89 66Q69 66 54.5 80.5Q40 95 40 115.5Q40 136 54.5 150.5Q69 165 89 165Q109 165 123.5 150.5Q138 136 138 115.5Q138 95 123.5 80.5Q109 66 89 66ZM211 66Q191 66 176.5 80.5Q162 95 162 115.5Q162 136 176.5 150.5Q191 165 211 165Q231 165 245.5 150.5Q260 136 260 115.5Q260 95 245.5 80.5Q231 66 211 66ZM103 101Q111 101 116.5 106.5Q122 112 122 120Q122 128 116.5 133.5Q111 139 103 139Q95 139 89.5 133.5Q84 128 84 120Q84 112 89.5 106.5Q95 101 103 101ZM225 101Q233 101 238.5 106.5Q244 112 244 120Q244 128 238.5 133.5Q233 139 225 139Q217 139 211.5 133.5Q206 128 206 120Q206 112 211.5 106.5Q217 101 225 101Z"/>');
var FileTypePuppetFill = /* @__PURE__ */ createFillIcon("file-type-puppet", "0 0 300 300", "currentColor", '<path d="M241 8Q243 4 247.5 2.5Q252 1 256.5 3.5Q261 6 262 11Q263 16 261 20L244 49L255 187L283 203Q287 205 288 210Q289 215 287 219L245 292Q242 296 237.5 297.5Q233 299 229 296L156 254Q151 252 150 247Q149 242 151 238L193 165Q196 161 200.5 159.5Q205 158 209 161L231 173L222 64L123 111L144 123Q149 126 150 130.5Q151 135 149 139L107 212Q104 216 99.5 217.5Q95 219 91 216L18 174Q13 172 12 167Q11 162 13 158L55 85Q58 81 62.5 79.5Q67 78 71 81L99 97L224 37Z"/>');
var FileTypePythonFill = /* @__PURE__ */ createFillIcon("file-type-python", "0 0 300 300", "currentColor", '<path d="M244 75Q264 75 278.5 89.5Q293 104 293 124V171Q293 191 278.5 205.5Q264 220 244 220H150Q145 220 141.5 223.5Q138 227 138 232Q138 237 141.5 240.5Q145 244 150 244H227V265Q227 277 218 286Q209 295 197 295H117Q105 295 96 286Q87 277 87 265V190Q87 179 94.5 171.5Q102 164 112 164H188Q208 164 222.5 149.5Q237 135 237 115V75ZM183 9Q195 9 204 18Q213 27 213 40V115Q213 125 205.5 132.5Q198 140 187 140H113Q92 140 77.5 154.5Q63 169 63 190V229H56Q36 229 21.5 215Q7 201 7 180V133Q7 113 21.5 98.5Q36 84 56 84H150Q155 84 158.5 80.5Q162 77 162 72.5Q162 68 158.5 64.5Q155 61 150 61H73V40Q73 27 82 18Q91 9 103 9Z"/>');
var FileTypeRescriptFill = /* @__PURE__ */ createFillIcon("file-type-rescript", "0 0 300 300", "currentColor", '<path d="M244 16Q260 16 272 28Q284 40 284 56V244Q284 260 272 272Q260 284 244 284H56Q40 284 28 272Q16 260 16 244V56Q16 40 28 28Q40 16 56 16ZM108 82Q103 82 99.5 85.5Q96 89 96 94V206Q96 211 99.5 214.5Q103 218 108 218Q113 218 116.5 214.5Q120 211 120 206V94Q120 89 116.5 85.5Q113 82 108 82ZM192 89Q181 89 172.5 97.5Q164 106 164 117.5Q164 129 172.5 137Q181 145 192.5 145Q204 145 212 137Q220 129 220 117.5Q220 106 212 97.5Q204 89 192 89Z"/>');
var FileTypeRollupFill = /* @__PURE__ */ createFillIcon("file-type-rollup", "0 0 300 300", "currentColor", '<path d="M206 42Q236 42 250 53Q253 56 256 60Q265 80 265 105Q265 134 237 162Q225 173 208 184L263 277Q267 283 263.5 289Q260 295 253 295H56Q51 295 48 291.5Q45 288 45 283Q45 236 60 190Q75 148 100 113.5Q125 79 153.5 60.5Q182 42 206 42ZM169 9Q193 9 214 19H206Q175 19 142 40.5Q109 62 82 99Q59 130 45 166V21Q45 16 48 12.5Q51 9 56 9Z"/>');
var FileTypeRustFill = /* @__PURE__ */ createFillIcon("file-type-rust", "0 0 300 300", "currentColor", '<path d="M147 164Q161 164 172.5 172.5Q184 181 188 195.5Q192 210 205 219.5Q218 229 234 229H270Q251 260 219 277.5Q187 295 150 295Q113 295 81 277.5Q49 260 30 229H131Q136 229 139.5 226Q143 223 143 218Q143 213 139.5 209.5Q136 206 131 206H105V164ZM150 9Q189 9 222 28.5Q255 48 274 80.5Q293 113 293 152Q293 180 282 206H234Q225 206 218.5 201Q212 196 210 188Q205 172 193 159Q204 154 211 143Q218 132 218 119Q218 101 205 88Q192 75 173 75H30Q49 45 81 27Q113 9 150 9ZM82 206H18Q7 180 7 152Q7 124 18 98H82ZM173 98Q182 98 188.5 104.5Q195 111 195 119.5Q195 128 188.5 134Q182 140 173 140H105V98Z"/>');
var FileTypeScalaFill = /* @__PURE__ */ createFillIcon("file-type-scala", "0 0 300 300", "currentColor", '<path d="M246 253Q246 257 244 260Q242 263 239 264Q208 276 139 286Q117 289 95 291L76 293Q71 293 67 289.5Q63 286 63 281V223L91 221Q116 218 139 216Q214 206 244 194L246 193ZM246 168 236 172Q208 183 136 192Q113 195 89 198L63 200V129L91 127Q116 125 139 122Q214 112 244 100L246 99ZM230 8Q236 6 241 9.5Q246 13 246 19V74L236 78Q208 89 136 99Q113 101 89 104L63 106V47Q63 42 66 39Q69 36 74 35L92 33Q115 31 136 28Q202 19 230 8Z"/>');
var FileTypeSlimFill = /* @__PURE__ */ createFillIcon("file-type-slim", "0 0 300 300", "currentColor", '<path d="M150 7Q181 7 204 27Q227 47 231 77H244Q256 77 265 86Q274 95 274 108V258Q274 270 265 279Q256 288 244 288H56Q44 288 35 279Q26 270 26 258V108Q26 95 35 86Q44 77 56 77H69Q73 47 96 27Q119 7 150 7ZM150 30Q134 30 120.5 38Q107 46 99 59.5Q91 73 91 89Q91 105 99 118.5Q107 132 120.5 140Q134 148 150 148Q166 148 179.5 140Q193 132 201 118.5Q209 105 209 89Q209 73 201 59.5Q193 46 179.5 38Q166 30 150 30ZM150 73Q155 73 158.5 76.5Q162 80 162 84V117Q162 122 158.5 125.5Q155 129 150 129Q145 129 141.5 125.5Q138 122 138 117V84Q138 80 141.5 76.5Q145 73 150 73ZM232 84Q232 83 232 83Z"/>');
var FileTypeSublimeFill = /* @__PURE__ */ createFillIcon("file-type-sublime", "0 0 300 300", "currentColor", '<path d="M218 233 51 297Q45 299 40 295.5Q35 292 35 286V229Q35 225 37 222Q39 219 43 218L98 198ZM249 3Q255 1 260 4.5Q265 8 265 14V71Q265 75 262.5 78Q260 81 257 83L147 117L256 143Q260 143 262.5 146.5Q265 150 265 154V207Q265 213 260 216.5Q255 220 250 218L44 157Q40 156 37.5 153Q35 150 35 146V93Q35 90 37 87Q39 84 43 82Z"/>');
var FileTypeSwiftFill = /* @__PURE__ */ createFillIcon("file-type-swift", "0 0 300 300", "currentColor", '<path d="M167 19Q169 16 173 14.5Q177 13 180 14Q209 23 231 42.5Q253 62 266 89Q279 116 279 147Q279 170 271 193Q281 204 286 217.5Q291 231 291 247Q291 259 287 271Q286 275 283.5 277Q281 279 277.5 279.5Q274 280 271 278Q268 276 266 273Q261 264 251.5 258.5Q242 253 232 253H229Q210 269 187.5 277.5Q165 286 140 286Q109 286 82 273.5Q55 261 35.5 239Q16 217 8 189Q6 185 7.5 181.5Q9 178 12.5 175.5Q16 173 20 173.5Q24 174 26 177Q40 189 57 195.5Q74 202 93 202H99Q118 201 136 193L126 184Q99 160 75 135L53 111Q42 98 34 88L21 71Q18 67 19 62.5Q20 58 24 55Q28 52 32.5 53Q37 54 40 58L52 73Q60 83 71 96Q102 128 163 163H162Q106 111 80 79L73 72L56 54Q53 50 53.5 45Q54 40 58 37Q62 34 66.5 34.5Q71 35 74 39L90 56Q110 76 133 94.5Q156 113 180 128L189 133Q194 117 194 101Q194 82 187.5 64.5Q181 47 168 33Q166 30 165.5 26Q165 22 167 19Z"/>');
var FileTypeTerraformFill = /* @__PURE__ */ createFillIcon("file-type-terraform", "0 0 300 300", "currentColor", '<path d="M186 215V288Q186 292 182.5 294Q179 296 175 294L122 263Q114 258 114 249V173ZM92 259ZM186 103V188L114 145V60ZM271 66Q275 64 278.5 66Q282 68 282 72V136Q282 145 274 150L210 188V103ZM19 14Q20 11 23 9.5Q26 8 29 10L90 46V132L26 94Q20 90 19 84ZM275 42Q271 42 267 43Q271 42 275 42Z"/>');
var FileTypeViteFill = /* @__PURE__ */ createFillIcon("file-type-vite", "0 0 300 300", "currentColor", '<path d="M244 19Q251 19 254.5 25.5Q258 32 253 38L204 96Q201 99 203 103.5Q205 108 209 108H281Q288 108 291.5 114.5Q295 121 291 126L169 290Q167 293 163 294.5Q159 296 155.5 294.5Q152 293 150 290Q148 287 148 283V211H66Q58 211 55 204Q52 197 56 192L107 128Q110 125 108 121Q106 117 102 117H19Q12 117 8.5 110.5Q5 104 9 98L66 23Q69 19 75 19Z"/>');
var FileTypeVscFill = /* @__PURE__ */ createFillIcon("file-type-vsc", "0 0 300 300", "currentColor", '<path d="M188 21Q195 13 205.5 12Q216 11 225 16L268 41L273 44L276 45Q280 47 282 50Q284 53 284 56V244Q284 247 282 250Q280 253 276 255L273 256L268 259L225 284Q216 289 205.5 288Q195 287 188 279L75 167L27 215Q24 218 19 218Q14 218 10.5 214.5Q7 211 7 206Q7 201 10 198L58 150L10 102Q7 99 7 94Q7 89 10.5 85.5Q14 82 19 82Q24 82 27 85L75 133ZM92 150 195 253V47Z"/>');
var FileTypeVueFill = /* @__PURE__ */ createFillIcon("file-type-vue", "0 0 300 300", "currentColor", '<path d="M272 23Q278 23 281.5 29Q285 35 282 40L160 270Q157 276 150 276Q143 276 140 270L18 40Q15 35 18 29Q21 23 28 23H76L140 142Q143 148 150 148Q157 148 160 142L224 23ZM150 111 102 23H198Z"/>');
var FileTypeWebAssemblyFill = /* @__PURE__ */ createFillIcon("file-type-web-assembly", "0 0 300 300", "currentColor", '<path d="M98 26Q103 26 106.5 29.5Q110 33 110 37Q110 54 121.5 65.5Q133 77 150 77Q167 77 178.5 65.5Q190 54 190 38Q190 33 193.5 29.5Q197 26 202 26H272Q277 26 280.5 29.5Q284 33 284 37V262Q284 267 280.5 270.5Q277 274 272 274H28Q23 274 19.5 270.5Q16 267 16 262V37Q16 33 19.5 29.5Q23 26 28 26Z"/>');
var FileTypeWebpackFill = /* @__PURE__ */ createFillIcon("file-type-webpack", "0 0 300 300", "currentColor", '<path d="M142 8Q150 5 158 8L269 72Q274 74 276.5 79Q279 84 279 90V215Q279 220 276.5 225Q274 230 269 233L160 295Q156 298 150 298Q144 298 140 295L31 233Q26 230 23.5 225Q21 220 21 215V90Q21 84 23.5 79Q26 74 31 72ZM155 70Q151 67 146 70L82 106Q76 110 76 116V188Q76 195 82 198L145 234Q150 237 155 234L218 198Q224 195 224 188V116Q224 110 218 106ZM139 158V206L98 182V134ZM202 182 161 206V158L202 134ZM191 116 150 140 109 116 150 92Z"/>');
var FileTypeWindowsFill = /* @__PURE__ */ createFillIcon("file-type-windows", "0 0 300 300", "currentColor", '<path d="M284 274Q284 279 280 282.5Q276 286 271 286L152 272V164H284ZM129 269 27 258Q22 257 19 253.5Q16 250 16 246V164H129ZM129 140H16V58Q16 54 19 50.5Q22 47 27 47L129 35ZM271 19Q276 18 280 21.5Q284 25 284 30V140H152V32Z"/>');
var FileTypeYarnFill = /* @__PURE__ */ createFillIcon("file-type-yarn", "0 0 300 300", "currentColor", '<path d="M143 6Q148 1 154 2Q158 3 160.5 6Q163 9 163 12L167 39L184 29Q189 27 194.5 29.5Q200 32 201 38Q203 51 203 66Q204 87 200.5 103Q197 119 180 139L170 150L180 157Q198 173 203.5 193Q209 213 203 236L211 232Q229 222 239 218Q255 210 268 207Q273 206 277 209Q281 212 282 216.5Q283 221 280.5 225Q278 229 273 230Q263 233 249 239Q239 243 222 253L221 254Q204 263 196 267Q181 274 170.5 275.5Q160 277 135 279.5Q110 282 96 282Q91 285 86 286Q70 291 52 288Q44 286 40 281Q36 276 36 269V267Q31 263 27 257Q20 246 18.5 233.5Q17 221 26 207Q30 200 36 194Q35 169 41 152Q44 143 53 136Q59 131 69 126L77 122Q71 118 68 114Q62 108 60 103Q55 93 58 79Q60 70 64 63L65 61Q67 58 70 57Q73 56 77 57H84L86 55Q91 48 97 44Q103 40 114 38L122 36Z"/>');
var FileFill = /* @__PURE__ */ createFillIcon("file", "0 0 300 300", "currentColor", '<path d="M234 7Q247 7 256 16Q265 25 265 37V262Q265 275 256 284Q247 293 234 293H66Q53 293 44 284Q35 275 35 262V143H141Q153 143 162 134Q171 125 171 112V7ZM148 112Q148 115 146 117.5Q144 120 141 120H37Q39 113 44 108L136 16Q141 11 148 9Z"/>');
var FilesFill = /* @__PURE__ */ createFillIcon("files", "0 0 300 300", "currentColor", '<path d="M188 63Q200 63 209 72Q218 81 218 94V262Q218 275 209 284Q200 293 188 293H56Q44 293 35 284Q26 275 26 262V176H103Q116 176 125 167Q134 158 134 145V63ZM244 7Q256 7 265 16Q274 25 274 37V225Q274 230 270.5 233.5Q267 237 262.5 237Q258 237 254.5 233.5Q251 230 251 225V37Q251 35 249 32.5Q247 30 244 30H141Q136 30 132.5 27Q129 24 129 19Q129 14 132.5 10.5Q136 7 141 7ZM110 145Q110 148 108 150Q106 152 103 152H26Q28 143 35 136L99 72Q104 67 110 65Z"/>');
var FilmStripFill = /* @__PURE__ */ createFillIcon("film-strip", "0 0 300 300", "currentColor", '<path d="M73 284H33Q26 284 21 279Q16 274 16 267V210H73ZM204 284H96V162H204ZM284 267Q284 274 279 279Q274 284 267 284H227V210H284ZM73 187H16V113H73ZM284 187H227V113H284ZM216 16H268Q275 17 279.5 21.5Q284 26 284 33V90H227V16H204V138H96V16H85ZM73 90H16V33Q16 26 20.5 21.5Q25 17 32 16H73Z"/>');
var FlagFill = /* @__PURE__ */ createFillIcon("flag", "0 0 300 300", "currentColor", '<path d="M251 7Q260 7 266 13Q272 19 272.5 27.5Q273 36 267 42L213 103L267 164Q273 171 272.5 179Q272 187 266 193Q260 199 251 199H59V281Q59 286 55.5 289.5Q52 293 47 293Q42 293 38.5 289.5Q35 286 35 281V28Q35 19 41.5 13Q48 7 56 7Z"/>');
var FloppyDiscFill = /* @__PURE__ */ createFillIcon("floppy-disc", "0 0 300 300", "currentColor", '<path d="M263 16Q271 16 277.5 22.5Q284 29 284 37V262Q284 271 277.5 277.5Q271 284 262 284H227V169Q227 164 223.5 160.5Q220 157 216 157H84Q80 157 76.5 160.5Q73 164 73 169V284H38Q29 284 22.5 277.5Q16 271 16 263V98Q16 89 23 83L84 21Q90 16 98 16ZM204 180V284H96V180Z"/>');
var FolderFill = /* @__PURE__ */ createFillIcon("folder", "0 0 300 300", "currentColor", '<path d="M131 35Q138 35 142 42L160 77H263Q275 77 284 86Q293 95 293 108V234Q293 247 284 256Q275 265 263 265H38Q25 265 16 256Q7 247 7 234V66Q7 53 16 44Q25 35 38 35Z"/>');
var GemFill = /* @__PURE__ */ createFillIcon("gem", "0 0 300 300", "currentColor", '<path d="M234 26Q241 26 244 31L291 106Q293 109 293 113Q293 117 290 120L159 288Q156 293 150 293Q144 293 141 288L10 120Q7 117 7 113Q7 109 9 106L56 31Q59 26 66 26Z"/>');
var GitBranchFill = /* @__PURE__ */ createFillIcon("git-branch", "0 0 300 300", "currentColor", '<path d="M225 7Q245 7 259.5 21.5Q274 36 274 56Q274 73 263.5 86.5Q253 100 237 104V169Q237 192 225 212Q213 232 193.5 243.5Q174 255 150 255H123Q119 272 105.5 282.5Q92 293 75 293Q55 293 40.5 278.5Q26 264 26 244Q26 227 36.5 213.5Q47 200 63 196V35Q63 30 66.5 26.5Q70 23 75 23Q80 23 83.5 26.5Q87 30 87 35V196Q100 199 109.5 209Q119 219 123 232H150Q167 232 181.5 223.5Q196 215 204.5 200.5Q213 186 213 169V104Q197 100 186.5 86.5Q176 73 176 56Q176 36 190.5 21.5Q205 7 225 7Z"/>');
var GitCommitHorizontalFill = /* @__PURE__ */ createFillIcon("git-commit-horizontal", "0 0 300 300", "currentColor", '<path d="M150 96Q169 96 184 108Q199 120 203 138H281Q286 138 289.5 141.5Q293 145 293 150Q293 155 289.5 158.5Q286 162 281 162H203Q199 180 184 192Q169 204 150 204Q131 204 116 192Q101 180 97 162H19Q14 162 10.5 158.5Q7 155 7 150Q7 145 10.5 141.5Q14 138 19 138H98Q102 120 116.5 108Q131 96 150 96Z"/>');
var GitCommitFill = /* @__PURE__ */ createFillIcon("git-commit", "0 0 300 300", "currentColor", '<path d="M150 7Q155 7 158.5 10.5Q162 14 162 19V97Q180 101 192 116Q204 131 204 150Q204 169 192 184Q180 199 162 203V281Q162 286 158.5 289.5Q155 293 150 293Q145 293 141.5 289.5Q138 286 138 281V203Q120 198 108 183.5Q96 169 96 150Q96 131 108 116.5Q120 102 138 97V19Q138 14 141.5 10.5Q145 7 150 7Z"/>');
var GitCompareFill = /* @__PURE__ */ createFillIcon("git-compare", "0 0 300 300", "currentColor", '<path d="M206 45Q227 45 241 59Q255 73 255 94V196Q272 200 282.5 213.5Q293 227 293 244Q293 264 278.5 278.5Q264 293 243.5 293Q223 293 209 278.5Q195 264 195 244Q195 227 205.5 213.5Q216 200 232 196V94Q232 83 224.5 75.5Q217 68 206 68H150Q145 68 141.5 64.5Q138 61 138 56Q138 51 141.5 48Q145 45 150 45ZM56 7Q77 7 91 21.5Q105 36 105 56Q105 73 94.5 86.5Q84 100 68 104V206Q68 217 75.5 224.5Q83 232 94 232H150Q155 232 158.5 235.5Q162 239 162 244Q162 249 158.5 252Q155 255 150 255H94Q73 255 59 241Q45 227 45 206V104Q28 100 17.5 86.5Q7 73 7 56Q7 36 21.5 21.5Q36 7 56 7Z"/>');
var GitForkFill = /* @__PURE__ */ createFillIcon("git-fork", "0 0 300 300", "currentColor", '<path d="M225 7Q245 7 259.5 21.5Q274 36 274 56Q274 73 263.5 86.5Q253 100 237 104V112Q237 133 222.5 147.5Q208 162 188 162H113Q102 162 94.5 169.5Q87 177 87 187V196Q103 200 113.5 213.5Q124 227 124 244Q124 264 109.5 278.5Q95 293 75 293Q55 293 40.5 278.5Q26 264 26 244Q26 227 36.5 213.5Q47 200 63 196V35Q63 30 66.5 26.5Q70 23 75 23Q80 23 83.5 26.5Q87 30 87 35V146Q99 138 113 138H188Q198 138 205.5 130.5Q213 123 213 113V104Q197 100 186.5 86.5Q176 73 176 56Q176 36 190.5 21.5Q205 7 225 7Z"/>');
var GitMergeFill = /* @__PURE__ */ createFillIcon("git-merge", "0 0 300 300", "currentColor", '<path d="M75 7Q95 7 109.5 21.5Q124 36 124 56Q124 73 113.5 86.5Q103 100 87 104V152Q88 174 99 192Q110 210 128.5 221Q147 232 169 232H177Q181 216 194.5 205.5Q208 195 225 195Q245 195 259.5 209Q274 223 274 243.5Q274 264 259.5 278.5Q245 293 225 293Q208 293 194.5 282.5Q181 272 177 255H169Q144 255 121 243Q109 237 100 227Q94 219 90 211L87 204V281Q87 286 83.5 289.5Q80 293 75 293Q70 293 66.5 289.5Q63 286 63 281V104Q47 100 36.5 86.5Q26 73 26 56Q26 36 40.5 21.5Q55 7 75 7Z"/>');
var GitPullRequestClosedFill = /* @__PURE__ */ createFillIcon("git-pull-request-closed", "0 0 300 300", "currentColor", '<path d="M225 129Q230 129 233.5 132.5Q237 136 237 141V196Q253 200 263.5 213.5Q274 227 274 244Q274 264 259.5 278.5Q245 293 225 293Q205 293 190.5 278.5Q176 264 176 244Q176 227 186.5 213.5Q197 200 213 196V141Q213 136 216.5 132.5Q220 129 225 129ZM75 7Q95 7 109.5 21.5Q124 36 124 56Q124 73 113.5 86.5Q103 100 87 104V274Q87 279 83.5 282.5Q80 286 75 286Q70 286 66.5 282.5Q63 279 63 274V104Q47 100 36.5 86.5Q26 73 26 56Q26 36 40.5 21.5Q55 7 75 7ZM252 13Q255 9 260 9Q265 9 268.5 12.5Q272 16 272 21Q272 26 268 29L242 56L268 83Q272 87 272 91.5Q272 96 268.5 99.5Q265 103 260 103Q255 103 252 100L225 73L198 100Q195 103 190 103Q185 103 181.5 99.5Q178 96 178 91.5Q178 87 182 83L208 56L182 29Q178 26 178 21Q178 16 181.5 12.5Q185 9 190 9Q195 9 198 13L225 40Z"/>');
var GitPullRequestCreateFill = /* @__PURE__ */ createFillIcon("git-pull-request-create", "0 0 300 300", "currentColor", '<path d="M225 185Q230 185 233.5 188.5Q237 192 237 197V227H267Q272 227 275.5 230.5Q279 234 279 239Q279 244 275.5 247.5Q272 251 267 251H237V281Q237 286 233.5 289.5Q230 293 225 293Q220 293 216.5 289.5Q213 286 213 281V251H183Q178 251 174.5 247.5Q171 244 171 239Q171 234 174.5 230.5Q178 227 183 227H213V197Q213 192 216.5 188.5Q220 185 225 185ZM75 7Q95 7 109.5 21.5Q124 36 124 56Q124 73 113.5 86.5Q103 100 87 104V274Q87 279 83.5 282.5Q80 286 75 286Q70 286 66.5 282.5Q63 279 63 274V104Q47 100 36.5 86.5Q26 73 26 56Q26 36 40.5 21.5Q55 7 75 7ZM169 54Q187 54 202.5 63Q218 72 227.5 87.5Q237 103 237 122V141Q237 145 233.5 148.5Q230 152 225 152Q220 152 216.5 148.5Q213 145 213 141V122Q213 103 200 90Q187 77 169 77Q164 77 160.5 73.5Q157 70 157 65.5Q157 61 160.5 57.5Q164 54 169 54Z"/>');
var GitPullRequestDoneFill = /* @__PURE__ */ createFillIcon("git-pull-request-done", "0 0 300 300", "currentColor", '<path d="M75 7Q95 7 109.5 21.5Q124 36 124 56Q124 73 113.5 86.5Q103 100 87 104V274Q87 279 83.5 282.5Q80 286 75 286Q70 286 66.5 282.5Q63 279 63 274V104Q47 100 36.5 86.5Q26 73 26 56Q26 36 40.5 21.5Q55 7 75 7ZM263 206Q266 202 271.5 202Q277 202 281 206Q285 210 285 215.5Q285 221 281 225L225 281Q221 285 215.5 285Q210 285 206 281L178 253Q174 249 174 243.5Q174 238 178 234.5Q182 231 187.5 231Q193 231 197 234L216 253ZM169 54Q187 54 202.5 63Q218 72 227.5 87.5Q237 103 237 122V169Q237 174 233.5 177Q230 180 225 180Q220 180 216.5 177Q213 174 213 169V122Q213 103 200 90Q187 77 169 77Q164 77 160.5 73.5Q157 70 157 65.5Q157 61 160.5 57.5Q164 54 169 54Z"/>');
var GitPullRequestDraftFill = /* @__PURE__ */ createFillIcon("git-pull-request-draft", "0 0 300 300", "currentColor", '<path d="M225 166Q230 166 233.5 169.5Q237 173 237 178V196Q253 200 263.5 213.5Q274 227 274 244Q274 264 259.5 278.5Q245 293 225 293Q205 293 190.5 278.5Q176 264 176 244Q176 227 186.5 213.5Q197 200 213 196V178Q213 173 216.5 169.5Q220 166 225 166ZM75 7Q95 7 109.5 21.5Q124 36 124 56Q124 73 113.5 86.5Q103 100 87 104V274Q87 279 83.5 282.5Q80 286 75 286Q70 286 66.5 282.5Q63 279 63 274V104Q47 100 36.5 86.5Q26 73 26 56Q26 36 40.5 21.5Q55 7 75 7ZM225 91Q230 91 233.5 94.5Q237 98 237 103V122Q237 127 233.5 130.5Q230 134 225 134Q220 134 216.5 130.5Q213 127 213 122V103Q213 98 216.5 94.5Q220 91 225 91ZM225 16Q230 16 233.5 19.5Q237 23 237 28V47Q237 52 233.5 55.5Q230 59 225 59Q220 59 216.5 55.5Q213 52 213 47V28Q213 23 216.5 19.5Q220 16 225 16Z"/>');
var GitPullRequestFill = /* @__PURE__ */ createFillIcon("git-pull-request", "0 0 300 300", "currentColor", '<path d="M169 54Q187 54 202.5 63Q218 72 227.5 87.5Q237 103 237 122V196Q253 200 263.5 213.5Q274 227 274 244Q274 264 259.5 278.5Q245 293 225 293Q205 293 190.5 278.5Q176 264 176 244Q176 227 186.5 213.5Q197 200 213 196V122Q213 103 200 90Q187 77 169 77Q164 77 160.5 73.5Q157 70 157 65.5Q157 61 160.5 57.5Q164 54 169 54ZM75 7Q95 7 109.5 21.5Q124 36 124 56Q124 73 113.5 86.5Q103 100 87 104V274Q87 279 83.5 282.5Q80 286 75 286Q70 286 66.5 282.5Q63 279 63 274V104Q47 100 36.5 86.5Q26 73 26 56Q26 36 40.5 21.5Q55 7 75 7Z"/>');
var GitPullFill = /* @__PURE__ */ createFillIcon("git-pull", "0 0 300 300", "currentColor", '<path d="M150 185Q167 185 180.5 195.5Q194 206 198 223H272Q277 223 280.5 226.5Q284 230 284 234.5Q284 239 280.5 242.5Q277 246 272 246H198Q194 262 180.5 273Q167 284 150 284Q133 284 119.5 273Q106 262 102 246H28Q23 246 19.5 242.5Q16 239 16 234.5Q16 230 19.5 226.5Q23 223 28 223H102Q106 206 119.5 195.5Q133 185 150 185ZM150 7Q155 7 158.5 10.5Q162 14 162 19V112L207 67Q211 63 215.5 63Q220 63 223.5 66.5Q227 70 227 75Q227 80 224 83L158 149Q155 152 150 152Q145 152 142 149L76 83Q73 80 73 75Q73 70 76.5 66.5Q80 63 84.5 63Q89 63 93 67L138 112V19Q138 14 141.5 10.5Q145 7 150 7Z"/>');
var GitPushFill = /* @__PURE__ */ createFillIcon("git-push", "0 0 300 300", "currentColor", '<path d="M150 185Q167 185 180.5 195.5Q194 206 198 223H272Q277 223 280.5 226.5Q284 230 284 234.5Q284 239 280.5 242.5Q277 246 272 246H198Q194 262 180.5 273Q167 284 150 284Q133 284 119.5 273Q106 262 102 246H28Q23 246 19.5 242.5Q16 239 16 234.5Q16 230 19.5 226.5Q23 223 28 223H102Q106 206 119.5 195.5Q133 185 150 185ZM150 7Q155 7 158 10L224 76Q227 80 227 84.5Q227 89 223.5 92.5Q220 96 215.5 96Q211 96 207 93L162 47V141Q162 145 158.5 148.5Q155 152 150 152Q145 152 141.5 148.5Q138 145 138 141V47L93 93Q89 96 84.5 96Q80 96 76.5 92.5Q73 89 73 84.5Q73 80 76 76L142 10Q145 7 150 7Z"/>');
var GlobeFill = /* @__PURE__ */ createFillIcon("globe", "0 0 300 300", "currentColor", '<path d="M204 162Q202 214 186 251Q178 270 168.5 279Q159 288 150 288Q141 288 131.5 279Q122 270 114 251Q98 214 96 162ZM73 162Q75 219 93 261Q99 276 108 287Q66 274 38.5 240Q11 206 8 162ZM292 162Q289 206 261.5 240Q234 274 192 287Q201 276 207 261Q225 219 227 162ZM108 13Q99 24 93 39Q75 81 73 138H8Q11 94 38.5 60Q66 26 108 13ZM150 12Q159 12 168.5 21Q178 30 186 49Q202 86 204 138H96Q98 86 114 49Q122 30 131.5 21Q141 12 150 12ZM192 13Q234 26 261.5 60Q289 94 292 138H227Q225 81 207 39Q201 24 192 13Z"/>');
var HeartFill = /* @__PURE__ */ createFillIcon("heart", "0 0 300 300", "currentColor", '<path d="M175 53Q188 39 206.5 34Q225 29 243.5 34Q262 39 275.5 52.5Q289 66 294 84.5Q299 103 294 121.5Q289 140 275 154L162 267Q157 272 150 272Q143 272 138 267L25 154Q11 140 6 121.5Q1 103 6 84.5Q11 66 24.5 52.5Q38 39 56.5 34Q75 29 93.5 34Q112 39 125 53L150 77Z"/>');
var HexagonFill = /* @__PURE__ */ createFillIcon("hexagon", "0 0 300 300", "currentColor", '<path d="M135 9Q142 5 150 5Q158 5 165 9L264 66Q271 71 275 78Q279 85 279 93V207Q279 215 275 222Q271 229 264 234L165 291Q158 295 150 295Q142 295 135 291L36 234Q29 229 25 222Q21 215 21 207V93Q21 85 25 78Q29 71 36 66Z"/>');
var ICircleFill = /* @__PURE__ */ createFillIcon("i-circle", "0 0 300 300", "currentColor", '<path d="M150 7Q189 7 222 26Q255 45 274 78Q293 111 293 150Q293 189 274 222Q255 255 222 274Q189 293 150 293Q111 293 78 274Q45 255 26 222Q7 189 7 150Q7 111 26 78Q45 45 78 26Q111 7 150 7ZM150 157Q145 157 141.5 160.5Q138 164 138 169V206Q138 211 141.5 214.5Q145 218 150 218Q155 218 158.5 214.5Q162 211 162 206V169Q162 164 158.5 160.5Q155 157 150 157ZM150 80Q142 80 136.5 85.5Q131 91 131 98.5Q131 106 136.5 111.5Q142 117 150 117Q158 117 163.5 111.5Q169 106 169 98.5Q169 91 163.5 85.5Q158 80 150 80Z"/>');
var ImageSquareFill = /* @__PURE__ */ createFillIcon("image-square", "0 0 300 300", "currentColor", '<path d="M244 16Q260 16 272 28Q284 40 284 56V244Q284 260 272 272Q260 284 244 284H56Q40 284 28 272Q16 260 16 244V56Q16 40 28 28Q40 16 56 16ZM134 155Q125 146 112.5 146Q100 146 91 155L51 195Q45 201 45 210V244Q45 249 48 252Q51 255 56 255H206Q210 255 213 253.5Q216 252 217 248.5Q218 245 217.5 241.5Q217 238 215 235ZM197 75Q185 75 177 83Q169 91 169 103Q169 115 177 123Q185 131 197 131Q209 131 217 123Q225 115 225 103Q225 91 217 83Q209 75 197 75Z"/>');
var ImageFill = /* @__PURE__ */ createFillIcon("image", "0 0 300 300", "currentColor", '<path d="M263 26Q275 26 284 35Q293 44 293 56V244Q293 256 284 265Q275 274 263 274H38Q25 274 16 265Q7 256 7 244V56Q7 44 16 35Q25 26 38 26ZM125 146Q116 137 103 137Q90 137 82 146L41 186Q35 192 35 201V234Q35 239 38.5 242.5Q42 246 47 246H197Q200 246 203 244Q206 242 207.5 239Q209 236 208.5 232.5Q208 229 205 226ZM216 75Q204 75 195.5 83Q187 91 187.5 103Q188 115 196 123Q204 131 215.5 131Q227 131 235.5 123Q244 115 244 103Q244 91 235.5 83Q227 75 216 75Z"/>');
var IssueClosedFill = /* @__PURE__ */ createFillIcon("issue-closed", "0 0 300 300", "currentColor", '<path d="M150 7Q189 7 222 26Q255 45 274 78Q293 111 293 150Q293 189 274 222Q255 255 222 274Q189 293 150 293Q111 293 78 274Q45 255 26 222Q7 189 7 150Q7 111 26 78Q45 45 78 26Q111 7 150 7ZM224 109Q220 105 215.5 105Q211 105 207 109L136 180L102 146Q99 143 94 143Q89 143 85.5 146.5Q82 150 82 155Q82 160 85 163L121 199Q127 205 136 205Q145 205 151 199L224 125Q227 122 227 117Q227 112 224 109Z"/>');
var LaptopFill = /* @__PURE__ */ createFillIcon("laptop", "0 0 300 300", "currentColor", '<path d="M291 228Q291 228 291 228L298 241Q302 249 297 257Q292 265 283 265H17Q8 265 3 257Q-2 249 2 241L28 190H272ZM234 35Q247 35 256 44Q265 53 265 66V166H35V66Q35 53 44 44Q53 35 66 35Z"/>');
var LayersFill = /* @__PURE__ */ createFillIcon("layers", "0 0 300 300", "currentColor", '<path d="M271 203Q275 201 280 202.5Q285 204 287 208Q289 212 287.5 216.5Q286 221 282 224L160 289Q150 295 140 289L18 224Q14 221 12.5 216.5Q11 212 13 208Q15 204 20 202.5Q25 201 29 203L150 268ZM271 142Q275 140 280 141.5Q285 143 287 147Q289 151 287.5 155.5Q286 160 282 163L160 228Q150 234 140 228L18 163Q14 160 12.5 155.5Q11 151 13 147Q15 143 20 141.5Q25 140 29 142L150 207ZM142 10Q150 7 158 10L279 75Q288 79 288 89Q288 99 279 104L160 167Q150 173 140 167L21 104Q12 99 12 89Q12 79 21 75Z"/>');
var LayoutPanelBottomFill = /* @__PURE__ */ createFillIcon("layout-panel-bottom", "0 0 300 300", "currentColor", '<path d="M263 35Q275 35 284 44Q293 53 293 66V234Q293 247 284 256Q275 265 263 265H38Q25 265 16 256Q7 247 7 234V66Q7 53 16 44Q25 35 38 35ZM42 195Q37 195 33.5 198Q30 201 30 206V230Q30 235 33.5 238Q37 241 42 241H258Q263 241 266.5 238Q270 235 270 230V206Q270 201 266.5 198Q263 195 258 195Z"/>');
var LayoutSidebarLeftFill = /* @__PURE__ */ createFillIcon("layout-sidebar-left", "0 0 300 300", "currentColor", '<path d="M263 35Q275 35 284 44Q293 53 293 66V234Q293 247 284 256Q275 265 263 265H38Q25 265 16 256Q7 247 7 234V66Q7 53 16 44Q25 35 38 35ZM42 59Q37 59 33.5 62Q30 65 30 70V230Q30 235 33.5 238Q37 241 42 241H66Q70 241 73.5 238Q77 235 77 230V70Q77 65 73.5 62Q70 59 66 59Z"/>');
var LayoutSidebarRightFill = /* @__PURE__ */ createFillIcon("layout-sidebar-right", "0 0 300 300", "currentColor", '<path d="M263 35Q275 35 284 44Q293 53 293 66V234Q293 247 284 256Q275 265 263 265H38Q25 265 16 256Q7 247 7 234V66Q7 53 16 44Q25 35 38 35ZM234 59Q230 59 226.5 62Q223 65 223 70V230Q223 235 226.5 238Q230 241 234 241H258Q263 241 266.5 238Q270 235 270 230V70Q270 65 266.5 62Q263 59 258 59Z"/>');
var LayoutSplitHorizontalFill = /* @__PURE__ */ createFillIcon("layout-split-horizontal", "0 0 300 300", "currentColor", '<path d="M138 35V265H38Q25 265 16 256Q7 247 7 234V66Q7 53 16 44Q25 35 38 35ZM263 35Q275 35 284 44Q293 53 293 66V234Q293 247 284 256Q275 265 263 265H162V35Z"/>');
var LayoutSplitVerticalFill = /* @__PURE__ */ createFillIcon("layout-split-vertical", "0 0 300 300", "currentColor", '<path d="M293 234Q293 247 284 256Q275 265 263 265H38Q25 265 16 256Q7 247 7 234V162H293ZM263 35Q275 35 284 44Q293 53 293 66V138H7V66Q7 53 16 44Q25 35 38 35Z"/>');
var LightbulbSparkleFill = /* @__PURE__ */ createFillIcon("lightbulb-sparkle", "0 0 300 300", "currentColor", '<path d="M117 50Q122 43 131.5 43Q141 43 146 50L179 121L247 153Q254 156 256 162.5Q258 169 256 175Q254 181 247 184L179 216L147 285Q144 291 137.5 293.5Q131 296 125 293.5Q119 291 116 285L84 216L15 184Q9 181 6.5 175Q4 169 6.5 162.5Q9 156 15 153L84 121ZM232 8Q234 3 239 3Q244 3 246 8L260 40L292 54Q297 56 297 61Q297 66 292 68L260 82L246 114Q244 119 239 119Q234 119 232 114L218 82L186 68Q181 66 181 61Q181 56 186 54L218 40Z"/>');
var LightbulbFill = /* @__PURE__ */ createFillIcon("lightbulb", "0 0 300 300", "currentColor", '<path d="M181 284Q178 288 174.5 290.5Q171 293 166 293H134Q129 293 125.5 290.5Q122 288 119 284L103 250H197ZM150 7Q177 7 200.5 20.5Q224 34 237.5 57Q251 80 251 107Q251 134 238 156.5Q225 179 204 193V228H96V193Q75 179 62 156.5Q49 134 49 107Q49 80 62.5 57Q76 34 99.5 20.5Q123 7 150 7Z"/>');
var LightningFill = /* @__PURE__ */ createFillIcon("lightning", "0 0 300 300", "currentColor", '<path d="M150 7Q152 4 155.5 3Q159 2 163 3Q167 4 169 7Q171 10 171 14V101H263Q270 101 273 107Q276 113 272 119L150 293Q148 296 144.5 297Q141 298 137 297Q133 296 131 293Q129 290 129 286V199H38Q30 199 27 193Q24 187 28 181Z"/>');
var LinkExternalFill = /* @__PURE__ */ createFillIcon("link-external", "0 0 300 300", "currentColor", '<path d="M28 232Q33 232 36.5 235.5Q40 239 40 244V253Q40 256 42 258Q44 260 47 260H56Q61 260 64.5 263.5Q68 267 68 272Q68 277 64.5 280.5Q61 284 56 284H47Q34 284 25 275Q16 266 16 253V244Q16 239 19.5 235.5Q23 232 28 232ZM131 260Q136 260 139.5 263.5Q143 267 143 272Q143 277 139.5 280.5Q136 284 131 284H103Q98 284 94.5 280.5Q91 277 91 272Q91 267 94.5 263.5Q98 260 103 260ZM206 260Q211 260 214.5 263.5Q218 267 218 272Q218 277 214.5 280.5Q211 284 206 284H178Q173 284 169.5 280.5Q166 277 166 272Q166 267 169.5 263.5Q173 260 178 260ZM253 16Q266 16 275 25Q284 34 284 47V197Q284 209 275 218Q266 227 253 227H103Q91 227 82 218Q73 209 73 197V47Q73 34 82 25Q91 16 103 16ZM28 157Q33 157 36.5 160.5Q40 164 40 169V197Q40 202 36.5 205.5Q33 209 28 209Q23 209 19.5 205.5Q16 202 16 197V169Q16 164 19.5 160.5Q23 157 28 157ZM150 73Q145 73 141.5 76.5Q138 80 138 84.5Q138 89 141.5 92.5Q145 96 150 96H187L132 151Q129 155 129 159.5Q129 164 132.5 167.5Q136 171 140.5 171Q145 171 149 168L204 113V150Q204 155 207.5 158.5Q211 162 215.5 162Q220 162 223.5 158.5Q227 155 227 150V84Q227 80 223.5 76.5Q220 73 216 73ZM28 82Q33 82 36.5 85.5Q40 89 40 94V122Q40 127 36.5 130.5Q33 134 28 134Q23 134 19.5 130.5Q16 127 16 122V94Q16 89 19.5 85.5Q23 82 28 82Z"/>');
var ListTodoFill = /* @__PURE__ */ createFillIcon("list-todo", "0 0 300 300", "currentColor", '<path d="M75 166Q91 166 104.5 174Q118 182 126 195.5Q134 209 134 225Q134 241 126 254.5Q118 268 104.5 276Q91 284 75 284Q59 284 45.5 276Q32 268 24 254.5Q16 241 16 225Q16 209 24 195.5Q32 182 45.5 174Q59 166 75 166ZM272 213Q277 213 280.5 216.5Q284 220 284 225Q284 230 280.5 233.5Q277 237 272 237H178Q173 237 169.5 233.5Q166 230 166 225Q166 220 169.5 216.5Q173 213 178 213ZM75 16Q91 16 104.5 24Q118 32 126 45.5Q134 59 134 75Q134 91 126 104.5Q118 118 104.5 126Q91 134 75 134Q59 134 45.5 126Q32 118 24 104.5Q16 91 16 75Q16 59 24 45.5Q32 32 45.5 24Q59 16 75 16ZM272 63Q277 63 280.5 66.5Q284 70 284 75Q284 80 280.5 83.5Q277 87 272 87H178Q173 87 169.5 83.5Q166 80 166 75Q166 70 169.5 66.5Q173 63 178 63Z"/>');
var LockLockedFill = /* @__PURE__ */ createFillIcon("lock-locked", "0 0 300 300", "currentColor", '<path d="M150 16Q171 16 189 26.5Q207 37 217 55Q227 73 227 94V120H253Q266 120 275 128.5Q284 137 284 150V253Q284 266 275 275Q266 284 253 284H47Q34 284 25 275Q16 266 16 253V150Q16 137 25 128.5Q34 120 47 120H73V94Q73 73 83 55Q93 37 111 26.5Q129 16 150 16ZM150 40Q128 40 112 55.5Q96 71 96 94V120H204V94Q204 71 188 55.5Q172 40 150 40Z"/>');
var LockUnlockedFill = /* @__PURE__ */ createFillIcon("lock-unlocked", "0 0 300 300", "currentColor", '<path d="M150 16Q171 16 189 26.5Q207 37 217 55Q227 73 227 94V120H253Q266 120 275 128.5Q284 137 284 150V253Q284 266 275 275Q266 284 253 284H47Q34 284 25 275Q16 266 16 253V150Q16 137 25 128.5Q34 120 47 120H204V94Q204 71 188 55.5Q172 40 150 40H131Q126 40 123 36.5Q120 33 120 28Q120 23 123 19.5Q126 16 131 16Z"/>');
var MagnifyingGlassMinusFill = /* @__PURE__ */ createFillIcon("magnifying-glass-minus", "0 0 300 300", "currentColor", '<path d="M122 16Q151 16 175 30.5Q199 45 213 69Q227 93 227 122Q227 159 204 188L271 254Q274 258 274 262.5Q274 267 270.5 270.5Q267 274 262.5 274Q258 274 254 271L188 204Q159 227 122 227Q93 227 69 213Q45 199 30.5 175Q16 151 16 122Q16 93 30.5 69Q45 45 69 30.5Q93 16 122 16ZM84 110Q79 110 75.5 113.5Q72 117 72 122Q72 127 75.5 130.5Q79 134 84 134H159Q164 134 167.5 130.5Q171 127 171 122Q171 117 167.5 113.5Q164 110 159 110Z"/>');
var MagnifyingGlassPlusFill = /* @__PURE__ */ createFillIcon("magnifying-glass-plus", "0 0 300 300", "currentColor", '<path d="M122 16Q93 16 69 30.5Q45 45 30.5 69Q16 93 16 122Q16 151 30.5 175Q45 199 69 213Q93 227 122 227Q159 227 188 204L254 271Q258 274 262.5 274Q267 274 270.5 270.5Q274 267 274 262.5Q274 258 271 254L204 188Q227 159 227 122Q227 93 213 69Q199 45 175 30.5Q151 16 122 16ZM122 73Q127 73 130.5 76.5Q134 80 134 84V110H159Q164 110 167.5 113.5Q171 117 171 122Q171 127 167.5 130.5Q164 134 159 134H134V159Q134 164 130.5 167.5Q127 171 122 171Q117 171 113.5 167.5Q110 164 110 159V134H84Q79 134 76 130.5Q73 127 73 122Q73 117 76 113.5Q79 110 84 110H110V84Q110 80 113.5 76.5Q117 73 122 73Z"/>');
var MailFill = /* @__PURE__ */ createFillIcon("mail", "0 0 300 300", "currentColor", '<path d="M287 48Q293 56 293 66V234Q293 247 284 256Q275 265 263 265H38Q25 265 16 256Q7 247 7 234V66Q7 56 13 48L132 167Q139 175 150 175Q161 175 168 167ZM263 35Q264 35 267 35L152 151Q150 152 148 151L33 35H38Z"/>');
var MapPinFill = /* @__PURE__ */ createFillIcon("map-pin", "0 0 300 300", "currentColor", '<path d="M84 21Q114 1 150 1Q186 1 216 21Q243 40 256 69.5Q269 99 265 130.5Q261 162 241 188L159 293Q156 298 150 298Q144 298 141 293L59 188Q39 162 35 130.5Q31 99 44 69.5Q57 40 84 21ZM150 87Q137 87 128.5 96Q120 105 120 117.5Q120 130 128.5 139Q137 148 150 148H153Q165 146 172.5 137.5Q180 129 180 117Q180 105 172.5 96.5Q165 88 153 87Z"/>');
var MicFill = /* @__PURE__ */ createFillIcon("mic", "0 0 300 300", "currentColor", '<path d="M244 101Q249 101 252 104.5Q255 108 255 112V141Q255 162 247 181Q239 200 224.5 215Q210 230 190 238Q177 244 162 245V281Q162 286 158.5 289.5Q155 293 150 293Q145 293 141.5 289.5Q138 286 138 281V245Q123 244 110 238Q90 230 75.5 215Q61 200 53 181Q45 162 45 141V112Q45 108 48 104.5Q51 101 56 101Q61 101 64.5 104.5Q68 108 68 112V141Q68 157 74 172Q80 187 92 198.5Q104 210 119 216.5Q134 223 150 223Q166 223 181 216.5Q196 210 208 198.5Q220 187 226 172Q232 157 232 141V112Q232 108 235.5 104.5Q239 101 244 101ZM150 7Q170 7 184.5 21.5Q199 36 199 56V141Q199 161 184.5 175.5Q170 190 150 190Q130 190 115.5 175.5Q101 161 101 141V56Q101 36 115.5 21.5Q130 7 150 7Z"/>');
var MinusCircleFill = /* @__PURE__ */ createFillIcon("minus-circle", "0 0 300 300", "currentColor", '<path d="M150 7Q189 7 222 26Q255 45 274 78Q293 111 293 150Q293 189 274 222Q255 255 222 274Q189 293 150 293Q111 293 78 274Q45 255 26 222Q7 189 7 150Q7 111 26 78Q45 45 78 26Q111 7 150 7ZM94 138Q89 138 85.5 141.5Q82 145 82 150Q82 155 85.5 158.5Q89 162 94 162H206Q211 162 214.5 158.5Q218 155 218 150Q218 145 214.5 141.5Q211 138 206 138Z"/>');
var MobileFill = /* @__PURE__ */ createFillIcon("mobile", "0 0 300 300", "currentColor", '<path d="M216 7Q232 7 243.5 18.5Q255 30 255 47V253Q255 270 243.5 281.5Q232 293 216 293H84Q68 293 56.5 281.5Q45 270 45 253V47Q45 30 56.5 18.5Q68 7 84 7ZM131 223Q126 223 123 226.5Q120 230 120 234.5Q120 239 123 242.5Q126 246 131 246H169Q174 246 177 242.5Q180 239 180 234.5Q180 230 177 226.5Q174 223 169 223Z"/>');
var MoonFill = /* @__PURE__ */ createFillIcon("moon", "0 0 300 300", "currentColor", '<path d="M150 7Q154 7 157 9Q160 11 161 15Q162 19 161 22.5Q160 26 157 28Q142 40 133 57Q124 74 124 94Q124 116 135 135Q146 154 165 165Q184 176 206 176Q226 176 243 167Q260 158 272 143L274 141Q277 139 281.5 138.5Q286 138 290 142Q293 145 293 150Q293 189 274 222Q255 255 222 274Q189 293 150 293Q111 293 78 274Q45 255 26 222Q7 189 7 150Q7 111 26 78Q45 45 78 26Q111 7 150 7Z"/>');
var MusicFill = /* @__PURE__ */ createFillIcon("music", "0 0 300 300", "currentColor", '<path d="M261 18Q270 18 277 24Q284 30 284 39V192Q284 215 268 230.5Q252 246 229.5 246Q207 246 191.5 230.5Q176 215 176 192.5Q176 170 191.5 154Q207 138 230 138Q234 138 238 139Q246 141 250.5 144.5Q255 148 258 152L260 155V42L115 66V230Q115 252 99 268Q83 284 61 284Q39 284 23 268Q7 252 7 229.5Q7 207 23 191.5Q39 176 61 176Q75 176 85 184Q90 189 91 193V64Q91 56 96 50.5Q101 45 109 43Z"/>');
var MuteFill = /* @__PURE__ */ createFillIcon("mute", "0 0 300 300", "currentColor", '<path d="M136 35Q141 32 147 32.5Q153 33 157.5 37.5Q162 42 162 49V251Q162 258 157 262.5Q152 267 145.5 267.5Q139 268 134 263L75 204H33Q22 204 14.5 196.5Q7 189 7 178V122Q7 111 14.5 103.5Q22 96 33 96H75ZM273 104Q276 101 281 101Q286 101 289.5 104.5Q293 108 293 112.5Q293 117 290 121L260 150L290 179Q293 183 293 187.5Q293 192 289.5 195.5Q286 199 281 199Q276 199 273 196L244 167L215 196Q211 199 206 199Q201 199 198 195.5Q195 192 195 187.5Q195 183 198 179L227 150L198 121Q195 117 195 112.5Q195 108 198 104.5Q201 101 206 101Q211 101 215 104L244 133Z"/>');
var OwlFill = /* @__PURE__ */ createFillIcon("owl", "0 0 300 300", "currentColor", '<path d="M246 189Q246 219 231.5 244Q217 269 192 283.5Q167 298 138 298H66Q61 298 57.5 294.5Q54 291 54 286V168Q70 191 95.5 204Q121 217 150 217Q179 217 204.5 204Q230 191 246 168ZM204 68Q220 68 232 79Q244 90 246 105Q244 130 231 150.5Q218 171 196.5 183Q175 195 150 195Q125 195 103.5 183Q82 171 69 150.5Q56 130 54 105Q56 90 68 79Q80 68 97 68Q114 68 126 80.5Q138 93 138 110V122Q138 127 141.5 130.5Q145 134 150 134Q155 134 158.5 130.5Q162 127 162 122V110Q162 93 174 80.5Q186 68 204 68ZM150 2Q177 2 199.5 15.5Q222 29 234 52Q220 45 203.5 45Q187 45 173 52.5Q159 60 150 73Q141 60 127 52.5Q113 45 96.5 45Q80 45 66 52Q78 29 100.5 15.5Q123 2 150 2Z"/>');
var PackageZipperFill = /* @__PURE__ */ createFillIcon("package-zipper", "0 0 300 300", "currentColor", '<path d="M138 77H108Q103 77 99.5 80.5Q96 84 96 89Q96 94 99.5 97.5Q103 101 108 101H138V148H108Q103 148 99.5 151.5Q96 155 96 159.5Q96 164 99.5 167.5Q103 171 108 171H138V206Q138 211 141.5 214.5Q145 218 150 218Q155 218 158.5 214.5Q162 211 162 206V171H192Q197 171 200.5 167.5Q204 164 204 159.5Q204 155 200.5 151.5Q197 148 192 148H162V101H192Q197 101 200.5 97.5Q204 94 204 89Q204 84 200.5 80.5Q197 77 192 77H162V16H244Q260 16 272 28Q284 40 284 56V244Q284 260 272 272Q260 284 244 284H56Q40 284 28 272Q16 260 16 244V56Q16 40 28 28Q40 16 56 16H138Z"/>');
var PackageFill = /* @__PURE__ */ createFillIcon("package", "0 0 300 300", "currentColor", '<path d="M26 92 68 116V171Q68 176 71.5 179.5Q75 183 79.5 183Q84 183 87.5 179.5Q91 176 91 171V129L138 157V292L36 234Q29 229 25 222Q21 215 21 207V89ZM279 93V207Q279 215 275 222Q271 229 264 234L162 292V157L279 89ZM264 66Q266 67 267 69L150 136L102 109L221 41ZM135 9Q142 5 150 5Q158 5 165 9L197 28L80 96L33 69Z"/>');
var PaletteFill = /* @__PURE__ */ createFillIcon("palette", "0 0 300 300", "currentColor", '<path d="M150 7Q189 7 222 26Q255 45 274 78Q293 111 293 150Q293 171 287 191Q285 199 278 204Q271 209 263 209H206Q199 209 194.5 213.5Q190 218 190 225V267Q190 276 184 283Q178 290 168.5 291.5Q159 293 150 293Q111 293 78 274Q45 255 26 222Q7 189 7 150Q7 111 26 78Q45 45 78 26Q111 7 150 7ZM109 173Q106 167 98.5 165Q91 163 84 167Q81 168 79 171Q75 176 74 182L75 185Q75 188 76 190L79 195Q82 198 85.5 200Q89 202 94 202L97 201Q100 200 103 199Q108 196 110 191Q112 186 112 181L111 177ZM103 101Q96 97 88.5 99Q81 101 77 108Q73 115 75 122.5Q77 130 84 133.5Q91 137 98.5 135Q106 133 109.5 126.5Q113 120 111 112.5Q109 105 103 101ZM205 99Q201 99 196.5 101.5Q192 104 190 109Q188 114 188.5 118.5Q189 123 191 127L194 131Q199 135 206 136L211 135Q214 135 216 133L221 130Q225 125 226 118L225 115Q225 112 224 110L221 105L217 101L214 100L210 99ZM150 66Q142 66 136.5 71.5Q131 77 131 84.5Q131 92 136.5 97.5Q142 103 150 103Q158 103 163.5 97.5Q169 92 169 84.5Q169 77 163.5 71.5Q158 66 150 66Z"/>');
var PaperplaneFill = /* @__PURE__ */ createFillIcon("paperplane", "0 0 300 300", "currentColor", '<path d="M287 67 286 69 162 283Q158 290 150.5 291Q143 292 137 287.5Q131 283 131 275V155L287 65ZM271 45Q274 45 275 45L120 135L16 75Q9 71 8 63.5Q7 56 11.5 50.5Q16 45 24 45Z"/>');
var PassFill = /* @__PURE__ */ createFillIcon("pass", "0 0 300 300", "currentColor", '<path d="M150 7Q189 7 222 26Q255 45 274 78Q293 111 293 150Q293 189 274 222Q255 255 222 274Q189 293 150 293Q111 293 78 274Q45 255 26 222Q7 189 7 150Q7 111 26 78Q45 45 78 26Q111 7 150 7ZM224 109Q220 105 215.5 105Q211 105 207 109L136 180L102 146Q99 143 94 143Q89 143 85.5 146.5Q82 150 82 155Q82 160 85 163L121 199Q127 205 136 205Q145 205 151 199L224 125Q227 122 227 117Q227 112 224 109Z"/>');
var PauseCircleFill = /* @__PURE__ */ createFillIcon("pause-circle", "0 0 300 300", "currentColor", '<path d="M150 7Q189 7 222 26Q255 45 274 78Q293 111 293 150Q293 189 274 222Q255 255 222 274Q189 293 150 293Q111 293 78 274Q45 255 26 222Q7 189 7 150Q7 111 26 78Q45 45 78 26Q111 7 150 7ZM114 96Q110 96 106.5 99.5Q103 103 103 108V192Q103 197 106.5 200.5Q110 204 114.5 204Q119 204 122.5 200.5Q126 197 126 192V108Q126 103 122.5 99.5Q119 96 114 96ZM186 96Q181 96 177.5 99.5Q174 103 174 108V192Q174 197 177.5 200.5Q181 204 185.5 204Q190 204 193.5 200.5Q197 197 197 192V108Q197 103 193.5 99.5Q190 96 186 96Z"/>');
var PentagonFill = /* @__PURE__ */ createFillIcon("pentagon", "0 0 300 300", "currentColor", '<path d="M132 8Q140 2 150 2Q160 2 168 8L280 89Q288 95 291 104.5Q294 114 291 123L248 254Q245 264 237 269.5Q229 275 219 275H81Q71 275 63 269.5Q55 264 52 254L9 123Q6 114 9 104.5Q12 95 20 89Z"/>');
var PersonFill = /* @__PURE__ */ createFillIcon("person", "0 0 300 300", "currentColor", '<path d="M244 190Q260 190 272 201.5Q284 213 284 230V272Q284 277 280.5 280.5Q277 284 272 284H28Q23 284 19.5 280.5Q16 277 16 272V230Q16 213 28 201.5Q40 190 56 190ZM150 13Q169 13 185 22Q201 31 210.5 47.5Q220 64 220 82.5Q220 101 210.5 117.5Q201 134 185 143Q169 152 150 152Q131 152 115 143Q99 134 89.5 117.5Q80 101 80 82.5Q80 64 89.5 47.5Q99 31 115 22Q131 13 150 13Z"/>');
var PinFill = /* @__PURE__ */ createFillIcon("pin", "0 0 300 300", "currentColor", '<path d="M190 18Q194 16 198 16.5Q202 17 205 20L280 95Q284 98 284 103Q284 108 280 111L212 179L201 237Q199 247 189.5 250Q180 253 173 246L122 195L36 280Q33 284 28 284Q23 284 19.5 280.5Q16 277 16 272Q16 267 20 264L105 178L54 127Q47 120 50 110.5Q53 101 63 99L121 88Z"/>');
var PipeFill = /* @__PURE__ */ createFillIcon("pipe", "0 0 300 300", "currentColor", '<path d="M230 157Q235 157 238 153.5Q241 150 241 145V134H272Q277 134 280.5 130.5Q284 127 284 122V37Q284 33 280.5 29.5Q277 26 272 26H241V14Q241 9 238 5.5Q235 2 230 2Q225 2 221.5 5.5Q218 9 218 14V145Q218 150 221.5 153.5Q225 157 230 157ZM134 159Q134 149 141.5 141.5Q149 134 159 134H195V26H150Q116 26 87.5 42.5Q59 59 42.5 87.5Q26 116 26 150V195H134ZM122 284Q127 284 130.5 280.5Q134 277 134 272V241H145Q150 241 153.5 238Q157 235 157 230Q157 225 153.5 221.5Q150 218 145 218H14Q9 218 5.5 221.5Q2 225 2 230Q2 235 5.5 238Q9 241 14 241H26V272Q26 277 29.5 280.5Q33 284 38 284Z"/>');
var PlanFill = /* @__PURE__ */ createFillIcon("plan", "0 0 300 300", "currentColor", '<path d="M75 195Q95 195 109.5 209Q124 223 124 243.5Q124 264 109.5 278.5Q95 293 75 293Q55 293 40.5 278.5Q26 264 26 243.5Q26 223 40.5 209Q55 195 75 195ZM141 45Q145 45 148.5 48Q152 51 152 56Q152 61 148.5 64.5Q145 68 141 68H75Q60 68 50 78.5Q40 89 40 103.5Q40 118 50 128Q60 138 75 138H225Q241 138 254.5 146Q268 154 276 167.5Q284 181 284 197Q284 213 276 226.5Q268 240 254.5 247.5Q241 255 225 255H169Q164 255 160.5 252Q157 249 157 244Q157 239 160.5 235.5Q164 232 169 232H225Q240 232 250 221.5Q260 211 260 196.5Q260 182 250 172Q240 162 225 162H75Q59 162 45.5 154Q32 146 24 132.5Q16 119 16 103Q16 87 24 73.5Q32 60 45.5 52.5Q59 45 75 45ZM245 15Q248 12 253 12Q258 12 261.5 15.5Q265 19 265 23.5Q265 28 261 32L237 56L261 81Q265 84 265 89Q265 94 261.5 97.5Q258 101 253 101Q248 101 245 97L220 73L196 97Q192 101 187.5 101Q183 101 179.5 97.5Q176 94 176 89Q176 84 179 81L204 56L179 32Q176 28 176 23.5Q176 19 179.5 15.5Q183 12 187.5 12Q192 12 196 15L220 40Z"/>');
var PlayCircleFill = /* @__PURE__ */ createFillIcon("play-circle", "0 0 300 300", "currentColor", '<path d="M150 7Q189 7 222 26Q255 45 274 78Q293 111 293 150Q293 189 274 222Q255 255 222 274Q189 293 150 293Q111 293 78 274Q45 255 26 222Q7 189 7 150Q7 111 26 78Q45 45 78 26Q111 7 150 7ZM131 90Q123 86 115.5 90.5Q108 95 108 104V196Q108 205 115.5 209.5Q123 214 131 210L213 162Q219 158 219 150Q219 142 213 138Z"/>');
var PlayFill = /* @__PURE__ */ createFillIcon("play", "0 0 300 300", "currentColor", '<path d="M52 49Q52 37 59 29Q66 21 76.5 18.5Q87 16 97 22L273 124Q283 129 286.5 139.5Q290 150 286.5 160.5Q283 171 273 176L97 278Q87 284 76.5 281.5Q66 279 59 271Q52 263 52 251Z"/>');
var PlugFill = /* @__PURE__ */ createFillIcon("plug", "0 0 300 300", "currentColor", '<path d="M192 7Q197 7 200.5 10.5Q204 14 204 19V73H234Q239 73 242.5 76.5Q246 80 246 84V150Q246 171 235.5 189Q225 207 207.5 217Q190 227 169 227H162V281Q162 286 158.5 289.5Q155 293 150 293Q145 293 141.5 289.5Q138 286 138 281V227H131Q110 227 92.5 217Q75 207 64.5 189Q54 171 54 150V84Q54 80 57.5 76.5Q61 73 66 73H96V19Q96 14 99.5 10.5Q103 7 108 7Q113 7 116.5 10.5Q120 14 120 19V73H180V19Q180 14 183.5 10.5Q187 7 192 7Z"/>');
var PlusCircleFill = /* @__PURE__ */ createFillIcon("plus-circle", "0 0 300 300", "currentColor", '<path d="M150 7Q189 7 222 26Q255 45 274 78Q293 111 293 150Q293 189 274 222Q255 255 222 274Q189 293 150 293Q111 293 78 274Q45 255 26 222Q7 189 7 150Q7 111 26 78Q45 45 78 26Q111 7 150 7ZM150 82Q145 82 141.5 85.5Q138 89 138 94V138H94Q89 138 85.5 141.5Q82 145 82 150Q82 155 85.5 158.5Q89 162 94 162H138V206Q138 211 141.5 214.5Q145 218 150 218Q155 218 158.5 214.5Q162 211 162 206V162H206Q211 162 214.5 158.5Q218 155 218 150Q218 145 214.5 141.5Q211 138 206 138H162V94Q162 89 158.5 85.5Q155 82 150 82Z"/>');
var PointerArrowFill = /* @__PURE__ */ createFillIcon("pointer-arrow", "0 0 300 300", "currentColor", '<path d="M271 45Q280 45 285 52Q290 59 287 67L162 283Q158 290 150.5 291Q143 292 137 287.5Q131 283 131 275V142L16 75Q9 71 8 63.5Q7 56 11.5 50.5Q16 45 24 45Z"/>');
var PugFill = /* @__PURE__ */ createFillIcon("pug", "0 0 300 300", "currentColor", '<path d="M284 147V155Q284 191 266 221.5Q248 252 217 270Q186 288 150 288Q114 288 83 270Q52 252 34 221.5Q16 191 16 155V147L129 21H171ZM150 110Q145 110 141.5 113.5Q138 117 138 122V155Q121 160 111 174L84 209Q81 213 82 217.5Q83 222 87 225Q91 228 95.5 227.5Q100 227 103 223L129 188Q137 177 150 177Q163 177 171 188L197 223Q200 227 204.5 227.5Q209 228 213 225Q217 222 218 217.5Q219 213 216 209L189 174Q179 160 162 155V122Q162 117 158.5 113.5Q155 110 150 110ZM80 127Q74 127 70 131Q66 135 66 141Q66 147 70 151Q74 155 80 155Q86 155 90 151Q94 147 94 141Q94 135 90 131Q86 127 80 127ZM220 127Q214 127 210 131Q206 135 206 141Q206 147 210 151Q214 155 220 155Q226 155 230 151Q234 147 234 141Q234 135 230 131Q226 127 220 127ZM14 114 3 44Q2 39 5 35Q8 31 13 31L97 23ZM287 31Q292 31 295 35Q298 39 297 44L286 114L203 23Z"/>');
var QuestionCircleFill = /* @__PURE__ */ createFillIcon("question-circle", "0 0 300 300", "currentColor", '<path d="M150 7Q189 7 222 26Q255 45 274 78Q293 111 293 150Q293 189 274 222Q255 255 222 274Q189 293 150 293Q111 293 78 274Q45 255 26 222Q7 189 7 150Q7 111 26 78Q45 45 78 26Q111 7 150 7ZM150 197Q142 197 136.5 202.5Q131 208 131 215.5Q131 223 136.5 228.5Q142 234 150 234Q158 234 163.5 228.5Q169 223 169 215.5Q169 208 163.5 202.5Q158 197 150 197ZM147 63Q134 63 123 70Q112 77 107 89Q105 93 106.5 97.5Q108 102 112 104Q116 106 120.5 104.5Q125 103 127.5 98Q130 93 135.5 90Q141 87 147 87H159Q168 87 174 93Q180 99 180 108Q180 117 174 123Q168 129 159 129H155Q148 129 143.5 133.5Q139 138 139 145V159Q139 164 142 167.5Q145 171 150 171Q155 171 158.5 167.5Q162 164 162 159V152Q180 151 192 138.5Q204 126 204 107.5Q204 89 191 76Q178 63 159 63Z"/>');
var RemoteControlFill = /* @__PURE__ */ createFillIcon("remote-control", "0 0 300 300", "currentColor", '<path d="M173 143Q182 143 188.5 149Q195 155 195 164V272Q195 281 188.5 287Q182 293 173 293H127Q118 293 111.5 287Q105 281 105 272V164Q105 155 111.5 149Q118 143 127 143ZM150 63Q168 63 184 72Q200 81 209 97Q211 101 210 106Q209 111 204.5 113.5Q200 116 195.5 114.5Q191 113 189 109Q183 99 172.5 93Q162 87 150 87Q138 87 127.5 93Q117 99 111 109Q109 113 104.5 114.5Q100 116 95.5 113.5Q91 111 90 106Q89 101 91 97Q100 81 116 72Q132 63 150 63ZM150 7Q171 7 190 13.5Q209 20 225.5 32.5Q242 45 253.5 62Q265 79 270 99Q271 104 268.5 108Q266 112 261.5 113.5Q257 115 253 112.5Q249 110 247 105Q238 72 211 51Q184 30 150 30Q116 30 89 51Q62 72 53 105Q51 110 47 112.5Q43 115 38.5 113.5Q34 112 31.5 108Q29 104 30 99Q35 79 46.5 62Q58 45 74.5 32.5Q91 20 110 13.5Q129 7 150 7Z"/>');
var RobotFill = /* @__PURE__ */ createFillIcon("robot", "0 0 300 300", "currentColor", '<path d="M150 12Q155 12 158.5 15.5Q162 19 162 23V82H244Q260 82 272 93.5Q284 105 284 122V244Q284 260 272 272Q260 284 244 284H56Q40 284 28 272Q16 260 16 244V122Q16 105 28 93.5Q40 82 56 82H138V23Q138 19 141.5 15.5Q145 12 150 12ZM108 152Q103 152 99.5 155.5Q96 159 96 164V202Q96 206 99.5 209.5Q103 213 108 213Q113 213 116.5 209.5Q120 206 120 202V164Q120 159 116.5 155.5Q113 152 108 152ZM192 152Q187 152 183.5 155.5Q180 159 180 164V202Q180 206 183.5 209.5Q187 213 192 213Q197 213 200.5 209.5Q204 206 204 202V164Q204 159 200.5 155.5Q197 152 192 152Z"/>');
var SealFill = /* @__PURE__ */ createFillIcon("seal", "0 0 300 300", "currentColor", '<path d="M128 12Q137 4 150 4Q163 4 172 12L197 37H232Q245 37 253.5 46Q262 55 262 68V103L288 128Q296 137 296 150Q296 163 288 172L262 197V232Q262 245 253.5 253.5Q245 262 232 262H197L172 288Q163 296 150 296Q137 296 128 288L103 262H68Q55 262 46 253.5Q37 245 37 232V197L12 172Q4 163 4 150Q4 137 12 128L37 103V68Q37 55 46 46Q55 37 68 37H103Z"/>');
var ShapesSquareCircleFill = /* @__PURE__ */ createFillIcon("shapes-square-circle", "0 0 300 300", "currentColor", '<path d="M82 103V115Q82 136 90 155Q98 174 113 189Q128 204 147.5 212Q167 220 188 220H199V274Q199 279 195.5 282.5Q192 286 188 286H28Q23 286 19.5 282.5Q16 279 16 274V115Q16 110 19.5 106.5Q23 103 28 103ZM176 126V196Q166 194 156 190Q141 184 129.5 172.5Q118 161 112 146Q108 137 106 126ZM83 103Q86 77 100.5 55.5Q115 34 138 21.5Q161 9 188.5 9Q216 9 240.5 23.5Q265 38 279 62Q293 86 293 113.5Q293 141 280.5 164Q268 187 246.5 202Q225 217 199 219V115Q199 110 195.5 106.5Q192 103 188 103Z"/>');
var ShieldCheckFill = /* @__PURE__ */ createFillIcon("shield-check", "0 0 300 300", "currentColor", '<path d="M150 7Q156 7 159 12Q171 27 188.5 36Q206 45 225 45H263Q268 45 271 48.5Q274 52 274 57L268 174Q266 201 251.5 224Q237 247 213 260L156 292Q150 295 144 292L87 260Q63 247 48.5 224Q34 201 32 174L26 57Q26 52 29 48.5Q32 45 37 45H75Q94 45 111.5 36Q129 27 141 12Q144 7 150 7ZM205 114Q202 110 197 110Q192 110 189 114L141 162L121 142Q117 138 112.5 138Q108 138 104.5 141.5Q101 145 101 150Q101 155 104 158L126 180Q132 186 140.5 186Q149 186 156 180L205 130Q209 127 209 122Q209 117 205 114Z"/>');
var ShieldQuestionFill = /* @__PURE__ */ createFillIcon("shield-question", "0 0 300 300", "currentColor", '<path d="M150 7Q156 7 159 12Q171 27 188.5 36Q206 45 225 45H263Q268 45 271 48.5Q274 52 274 57L268 174Q266 201 251.5 224Q237 247 213 260L156 292Q150 295 144 292L87 260Q63 247 48.5 224Q34 201 32 174L26 57Q26 52 29 48.5Q32 45 37 45H75Q94 45 111.5 36Q129 27 141 12Q144 7 150 7ZM150 195Q143 195 138.5 199.5Q134 204 134 211Q134 218 138.5 222.5Q143 227 150 227Q157 227 161.5 222.5Q166 218 166 211Q166 204 161.5 199.5Q157 195 150 195ZM141 82Q131 82 122 87Q113 92 108 101L107 102Q105 106 106 110.5Q107 115 111 117.5Q115 120 120 119Q125 118 127 114L128 113Q132 105 141 105H152Q158 105 162 109.5Q166 114 166 119.5Q166 125 162.5 129Q159 133 154 134H152Q146 134 141.5 138Q137 142 137 149V159Q137 164 140.5 167.5Q144 171 149 171Q154 171 157.5 167.5Q161 164 161 159V156Q173 153 181.5 143Q190 133 190 120Q190 104 179 93Q168 82 152 82Z"/>');
var ShieldXFill = /* @__PURE__ */ createFillIcon("shield-x", "0 0 300 300", "currentColor", '<path d="M150 7Q156 7 159 12Q171 27 188.5 36Q206 45 225 45H263Q268 45 271 48.5Q274 52 274 57L268 174Q266 201 251.5 224Q237 247 213 260L156 292Q150 295 144 292L87 260Q63 247 48.5 224Q34 201 32 174L26 57Q26 52 29 48.5Q32 45 37 45H75Q94 45 111.5 36Q129 27 141 12Q144 7 150 7ZM191 109Q188 105 183 105Q178 105 175 109L150 133L125 109Q122 105 117 105Q112 105 108.5 108.5Q105 112 105 117Q105 122 109 125L133 150L109 175Q105 178 105 183Q105 188 108.5 191.5Q112 195 117 195Q122 195 125 191L150 167L175 191Q178 195 183 195Q188 195 191.5 191.5Q195 188 195 183Q195 178 191 175L167 150L191 125Q195 122 195 117Q195 112 191 109Z"/>');
var ShieldFill = /* @__PURE__ */ createFillIcon("shield", "0 0 300 300", "currentColor", '<path d="M150 7Q156 7 159 12Q171 27 188.5 36Q206 45 225 45H263Q268 45 271 48.5Q274 52 274 57L268 174Q266 201 251.5 224Q237 247 213 260L156 292Q150 295 144 292L87 260Q63 247 48.5 224Q34 201 32 174L26 57Q26 52 29 48.5Q32 45 37 45H75Q94 45 111.5 36Q129 27 141 12Q144 7 150 7Z"/>');
var SlidersFill = /* @__PURE__ */ createFillIcon("sliders", "0 0 300 300", "currentColor", '<path d="M70 162Q89 162 104 174Q119 186 123 204H263Q267 204 270.5 207.5Q274 211 274 215.5Q274 220 270.5 223.5Q267 227 263 227H123Q119 246 104 258Q89 270 70 270Q48 270 32 254Q16 238 16 215.5Q16 193 32 177.5Q48 162 70 162ZM230 30Q252 30 268 46Q284 62 284 84.5Q284 107 268 122.5Q252 138 230 138Q211 138 196 126Q181 114 177 96H38Q33 96 29.5 92.5Q26 89 26 84.5Q26 80 29.5 76.5Q33 73 38 73H177Q181 54 196 42Q211 30 230 30Z"/>');
var SmileyHappyFill = /* @__PURE__ */ createFillIcon("smiley-happy", "0 0 300 300", "currentColor", '<path d="M150 7Q189 7 222 26Q255 45 274 78Q293 111 293 150Q293 189 274 222Q255 255 222 274Q189 293 150 293Q111 293 78 274Q45 255 26 222Q7 189 7 150Q7 111 26 78Q45 45 78 26Q111 7 150 7ZM225 158Q221 157 216.5 159.5Q212 162 211 166Q206 187 188.5 200Q171 213 150 213Q129 213 111.5 200Q94 187 89 166Q88 162 83.5 159.5Q79 157 74.5 158Q70 159 67.5 163.5Q65 168 66 172Q74 201 97.5 219Q121 237 150 237Q179 237 202.5 219Q226 201 234 172Q235 168 232.5 163.5Q230 159 225 158ZM117 87Q112 87 108.5 90.5Q105 94 105 98V141Q105 145 108.5 148.5Q112 152 117 152Q122 152 125.5 148.5Q129 145 129 141V98Q129 94 125.5 90.5Q122 87 117 87ZM183 87Q178 87 174.5 90.5Q171 94 171 98V141Q171 145 174.5 148.5Q178 152 183 152Q188 152 191.5 148.5Q195 145 195 141V98Q195 94 191.5 90.5Q188 87 183 87Z"/>');
var SmileyNeutralFill = /* @__PURE__ */ createFillIcon("smiley-neutral", "0 0 300 300", "currentColor", '<path d="M150 7Q189 7 222 26Q255 45 274 78Q293 111 293 150Q293 189 274 222Q255 255 222 274Q189 293 150 293Q111 293 78 274Q45 255 26 222Q7 189 7 150Q7 111 26 78Q45 45 78 26Q111 7 150 7ZM103 190Q98 190 94.5 193.5Q91 197 91 201.5Q91 206 94.5 209.5Q98 213 103 213H197Q202 213 205.5 209.5Q209 206 209 201.5Q209 197 205.5 193.5Q202 190 197 190ZM117 87Q112 87 108.5 90.5Q105 94 105 98V141Q105 145 108.5 148.5Q112 152 117 152Q122 152 125.5 148.5Q129 145 129 141V98Q129 94 125.5 90.5Q122 87 117 87ZM183 87Q178 87 174.5 90.5Q171 94 171 98V141Q171 145 174.5 148.5Q178 152 183 152Q188 152 191.5 148.5Q195 145 195 141V98Q195 94 191.5 90.5Q188 87 183 87Z"/>');
var SmileySadFill = /* @__PURE__ */ createFillIcon("smiley-sad", "0 0 300 300", "currentColor", '<path d="M150 7Q189 7 222 26Q255 45 274 78Q293 111 293 150Q293 189 274 222Q255 255 222 274Q189 293 150 293Q111 293 78 274Q45 255 26 222Q7 189 7 150Q7 111 26 78Q45 45 78 26Q111 7 150 7ZM150 176Q130 176 112.5 183Q95 190 84 204Q81 207 81.5 212Q82 217 86 220Q90 223 94.5 222.5Q99 222 102 218Q109 210 122 204.5Q135 199 150 199Q165 199 178 204.5Q191 210 198 218Q201 222 205.5 222.5Q210 223 214 220Q218 217 218.5 212Q219 207 216 204Q205 190 187.5 183Q170 176 150 176ZM117 87Q112 87 108.5 90.5Q105 94 105 98V141Q105 145 108.5 148.5Q112 152 117 152Q122 152 125.5 148.5Q129 145 129 141V98Q129 94 125.5 90.5Q122 87 117 87ZM183 87Q178 87 174.5 90.5Q171 94 171 98V141Q171 145 174.5 148.5Q178 152 183 152Q188 152 191.5 148.5Q195 145 195 141V98Q195 94 191.5 90.5Q188 87 183 87Z"/>');
var SquareFill = /* @__PURE__ */ createFillIcon("square", "0 0 300 300", "currentColor", '<path d="M244 16Q260 16 272 28Q284 40 284 56V244Q284 260 272 272Q260 284 244 284H56Q40 284 28 272Q16 260 16 244V56Q16 40 28 28Q40 16 56 16Z"/>');
var SquaresMinusFill = /* @__PURE__ */ createFillIcon("squares-minus", "0 0 300 300", "currentColor", '<path d="M197 73Q209 73 218 82Q227 91 227 103V253Q227 266 218 275Q209 284 197 284H47Q34 284 25 275Q16 266 16 253V103Q16 91 25 82Q34 73 47 73ZM253 16Q266 16 275 25Q284 34 284 47V197Q284 202 280.5 205.5Q277 209 272 209Q267 209 263.5 205.5Q260 202 260 197V47Q260 44 258 42Q256 40 253 40H103Q98 40 94.5 36.5Q91 33 91 28Q91 23 94.5 19.5Q98 16 103 16ZM84 166Q80 166 76.5 169.5Q73 173 73 178Q73 183 76.5 186.5Q80 190 84 190H159Q164 190 167.5 186.5Q171 183 171 178Q171 173 167.5 169.5Q164 166 159 166Z"/>');
var SquaresPlusFill = /* @__PURE__ */ createFillIcon("squares-plus", "0 0 300 300", "currentColor", '<path d="M197 73Q209 73 218 82Q227 91 227 103V253Q227 266 218 275Q209 284 197 284H47Q34 284 25 275Q16 266 16 253V103Q16 91 25 82Q34 73 47 73ZM122 129Q117 129 113.5 132.5Q110 136 110 141V166H84Q80 166 76.5 169.5Q73 173 73 178Q73 183 76.5 186.5Q80 190 84 190H110V216Q110 220 113.5 223.5Q117 227 122 227Q127 227 130.5 223.5Q134 220 134 216V190H159Q164 190 167.5 186.5Q171 183 171 178Q171 173 167.5 169.5Q164 166 159 166H134V141Q134 136 130.5 132.5Q127 129 122 129ZM253 16Q266 16 275 25Q284 34 284 47V197Q284 202 280.5 205.5Q277 209 272 209Q267 209 263.5 205.5Q260 202 260 197V47Q260 44 258 42Q256 40 253 40H103Q98 40 94.5 36.5Q91 33 91 28Q91 23 94.5 19.5Q98 16 103 16Z"/>');
var SquaresXFill = /* @__PURE__ */ createFillIcon("squares-x", "0 0 300 300", "currentColor", '<path d="M197 73Q209 73 218 82Q227 91 227 103V253Q227 266 218 275Q209 284 197 284H47Q34 284 25 275Q16 266 16 253V103Q16 91 25 82Q34 73 47 73ZM161 139Q157 136 152 136Q147 136 144 139L122 162L100 139Q96 136 91.5 136Q87 136 83.5 139.5Q80 143 80 148Q80 153 83 156L105 178L83 200Q80 204 80 208.5Q80 213 83.5 216.5Q87 220 91.5 220Q96 220 100 217L122 195L144 217Q147 220 152 220Q157 220 160.5 216.5Q164 213 164 208.5Q164 204 161 200L138 178L161 156Q164 153 164 148Q164 143 161 139ZM253 16Q266 16 275 25Q284 34 284 47V197Q284 202 280.5 205.5Q277 209 272 209Q267 209 263.5 205.5Q260 202 260 197V47Q260 44 258 42Q256 40 253 40H103Q98 40 94.5 36.5Q91 33 91 28Q91 23 94.5 19.5Q98 16 103 16Z"/>');
var SquaresFill = /* @__PURE__ */ createFillIcon("squares", "0 0 300 300", "currentColor", '<path d="M197 73Q209 73 218 82Q227 91 227 103V253Q227 266 218 275Q209 284 197 284H47Q34 284 25 275Q16 266 16 253V103Q16 91 25 82Q34 73 47 73ZM253 16Q266 16 275 25Q284 34 284 47V197Q284 202 280.5 205.5Q277 209 272 209Q267 209 263.5 205.5Q260 202 260 197V47Q260 44 258 42Q256 40 253 40H103Q98 40 94.5 36.5Q91 33 91 28Q91 23 94.5 19.5Q98 16 103 16Z"/>');
var StarFill = /* @__PURE__ */ createFillIcon("star", "0 0 300 300", "currentColor", '<path d="M135 9Q140 1 149.5 1Q159 1 165 9L199 87L281 95Q289 96 293 101.5Q297 107 297 114Q297 121 291 125L230 181L247 261Q249 268 245 274Q241 280 234.5 282Q228 284 221 280L150 239L79 280Q72 284 65.5 282Q59 280 55 274Q51 268 53 261L70 181L9 125Q3 121 3 114Q3 107 7 101.5Q11 96 19 95L101 87Z"/>');
var StopCircleFill = /* @__PURE__ */ createFillIcon("stop-circle", "0 0 300 300", "currentColor", '<path d="M150 7Q189 7 222 26Q255 45 274 78Q293 111 293 150Q293 189 274 222Q255 255 222 274Q189 293 150 293Q111 293 78 274Q45 255 26 222Q7 189 7 150Q7 111 26 78Q45 45 78 26Q111 7 150 7ZM110 98Q105 98 101.5 101.5Q98 105 98 110V190Q98 195 101.5 198.5Q105 202 110 202H190Q195 202 198.5 198.5Q202 195 202 190V110Q202 105 198.5 101.5Q195 98 190 98Z"/>');
var StopFill = /* @__PURE__ */ createFillIcon("stop", "0 0 300 300", "currentColor", '<path d="M234 26Q251 26 262.5 37.5Q274 49 274 66V234Q274 251 262.5 262.5Q251 274 234 274H66Q49 274 37.5 262.5Q26 251 26 234V66Q26 49 37.5 37.5Q49 26 66 26Z"/>');
var SunFill = /* @__PURE__ */ createFillIcon("sun", "0 0 300 300", "currentColor", '<path d="M150 241Q155 241 158.5 244.5Q162 248 162 253V281Q162 286 158.5 289.5Q155 293 150 293Q145 293 141.5 289.5Q138 286 138 281V253Q138 248 141.5 244.5Q145 241 150 241ZM69 215Q72 211 77 211Q82 211 85.5 214.5Q89 218 89 223Q89 228 85 231L65 251Q62 254 57 254Q52 254 48.5 251Q45 248 45 243Q45 238 49 234ZM215 215Q218 211 223 211Q228 211 231 215L251 234Q255 238 255 243Q255 248 251.5 251Q248 254 243 254Q238 254 235 251L215 231Q211 228 211 223Q211 218 215 215ZM150 82Q168 82 184 91Q200 100 209 116Q218 132 218 150Q218 168 209 184Q200 200 184 209Q168 218 150 218Q132 218 116 209Q100 200 91 184Q82 168 82 150Q82 132 91 116Q100 100 116 91Q132 82 150 82ZM47 138Q52 138 55.5 141.5Q59 145 59 150Q59 155 55.5 158.5Q52 162 47 162H19Q14 162 10.5 158.5Q7 155 7 150Q7 145 10.5 141.5Q14 138 19 138ZM281 138Q286 138 289.5 141.5Q293 145 293 150Q293 155 289.5 158.5Q286 162 281 162H253Q248 162 245 158.5Q242 155 242 150Q242 145 245 141.5Q248 138 253 138ZM49 49Q53 45 57.5 45Q62 45 66 49L86 69Q89 72 89 77Q89 82 85.5 85.5Q82 89 77 89Q72 89 69 85L49 65Q46 62 46 57Q46 52 49 49ZM235 49Q238 45 243 45Q248 45 251.5 48.5Q255 52 255 57Q255 62 251 65L231 85Q228 89 223 89Q218 89 214.5 85.5Q211 82 211 77Q211 72 215 69ZM150 7Q155 7 158.5 10.5Q162 14 162 19V47Q162 52 158.5 55.5Q155 59 150 59Q145 59 141.5 55.5Q138 52 138 47V19Q138 14 141.5 10.5Q145 7 150 7Z"/>');
var TableFill = /* @__PURE__ */ createFillIcon("table", "0 0 300 300", "currentColor", '<path d="M16 207H87V274H42Q32 274 24 266.5Q16 259 16 248ZM284 248Q284 259 276 266.5Q268 274 258 274H110V207H284ZM16 116H87V184H16ZM284 184H110V116H284ZM258 26Q268 26 276 33.5Q284 41 284 52V93H16V52Q16 41 24 33.5Q32 26 42 26Z"/>');
var TagFill = /* @__PURE__ */ createFillIcon("tag", "0 0 300 300", "currentColor", '<path d="M263 7Q275 7 284 16Q293 25 293 37V133Q293 145 284 154L162 276Q153 285 140.5 285Q128 285 119 276L24 181Q15 172 15 159.5Q15 147 24 138L146 16Q155 7 167 7ZM206 73Q198 73 191.5 79Q185 85 185 93.5Q185 102 191.5 108.5Q198 115 206.5 115Q215 115 221 108.5Q227 102 227 93.5Q227 85 221 79Q215 73 206 73Z"/>');
var TagsChevronDownFill = /* @__PURE__ */ createFillIcon("tags-chevron-down", "0 0 300 300", "currentColor", '<path d="M265 216Q265 222 259 226L155 292Q149 295 144 291L41 226Q35 222 35 216V124L144 193Q149 196 155 194L265 124ZM247 9Q253 5 259 8.5Q265 12 265 19V96L150 169L35 96V19Q35 12 41 8.5Q47 5 53 9L150 70Z"/>');
var TagsChevronLeftFill = /* @__PURE__ */ createFillIcon("tags-chevron-left", "0 0 300 300", "currentColor", '<path d="M107 144Q104 149 106 155L176 265H84Q78 265 74 259L8 155Q5 149 9 144L74 41Q78 35 84 35H176ZM281 35Q288 35 291.5 41Q295 47 291 53L230 150L291 247Q295 253 291.5 259Q288 265 281 265H204L131 150L204 35Z"/>');
var TagsChevronRightFill = /* @__PURE__ */ createFillIcon("tags-chevron-right", "0 0 300 300", "currentColor", '<path d="M107 53 169 150 96 265H19Q12 265 8.5 259Q5 253 9 247L70 150L9 53Q5 47 8.5 41Q12 35 19 35H96ZM216 35Q222 35 226 41L292 145Q295 151 291 156L226 259Q222 265 216 265H124L193 156Q196 151 193 145L124 35Z"/>');
var TagsChevronUpFill = /* @__PURE__ */ createFillIcon("tags-chevron-up", "0 0 300 300", "currentColor", '<path d="M247 193 265 204V281Q265 288 259 291.5Q253 295 247 291L150 230L53 291Q47 295 41 291.5Q35 288 35 281V204L150 131ZM145 8Q151 5 156 9L259 74Q265 78 265 84V176L156 107Q151 104 145 106L35 176V84Q35 78 41 74Z"/>');
var TerminalRectangleFill = /* @__PURE__ */ createFillIcon("terminal-rectangle", "0 0 300 300", "currentColor", '<path d="M263 35Q275 35 284 44Q293 53 293 66V234Q293 247 284 256Q275 265 263 265H38Q25 265 16 256Q7 247 7 234V66Q7 53 16 44Q25 35 38 35ZM83 95Q80 91 75 91Q70 91 66.5 94.5Q63 98 63 103Q63 108 67 111L105 150L67 189Q63 192 63 197Q63 202 66.5 205.5Q70 209 75 209Q80 209 83 205L130 158Q134 155 134 150Q134 145 130 142ZM169 185Q164 185 160.5 188.5Q157 192 157 197Q157 202 160.5 205.5Q164 209 169 209H225Q230 209 233.5 205.5Q237 202 237 197Q237 192 233.5 188.5Q230 185 225 185Z"/>');
var TextTSquareFill = /* @__PURE__ */ createFillIcon("text-t-square", "0 0 300 300", "currentColor", '<path d="M244 16Q260 16 272 28Q284 40 284 56V244Q284 260 272 272Q260 284 244 284H56Q40 284 28 272Q16 260 16 244V56Q16 40 28 28Q40 16 56 16ZM103 91Q98 91 94.5 94.5Q91 98 91 103Q91 108 94.5 111.5Q98 115 103 115H138V197Q138 202 141.5 205.5Q145 209 150 209Q155 209 158.5 205.5Q162 202 162 197V115H197Q202 115 205.5 111.5Q209 108 209 103Q209 98 205.5 94.5Q202 91 197 91Z"/>');
var ThumbsDownFill = /* @__PURE__ */ createFillIcon("thumbs-down", "0 0 300 300", "currentColor", '<path d="M213 16V154L160 278Q157 284 150 284H136Q127 284 121 277.5Q115 271 115 263V199H60Q42 199 30 185.5Q18 172 20 155L32 52Q34 37 45.5 26.5Q57 16 72 16ZM281 16Q286 16 289.5 19.5Q293 23 293 28V141Q293 145 289.5 148.5Q286 152 281 152H237V16Z"/>');
var ThumbsUpFill = /* @__PURE__ */ createFillIcon("thumbs-up", "0 0 300 300", "currentColor", '<path d="M73 284H28Q23 284 19.5 280.5Q16 277 16 272V159Q16 155 19.5 151.5Q23 148 28 148H73ZM173 16Q182 16 188.5 22.5Q195 29 195 37V101H250Q268 101 279.5 114.5Q291 128 289 145L277 248Q275 263 264 273.5Q253 284 237 284H96V146L149 22Q153 16 159 16Z"/>');
var TrashFill = /* @__PURE__ */ createFillIcon("trash", "0 0 300 300", "currentColor", '<path d="M180 7Q187 7 192.5 11Q198 15 200 22L206 54H272Q277 54 280.5 57.5Q284 61 284 65.5Q284 70 280.5 73.5Q277 77 272 77H255V253Q255 270 243.5 281.5Q232 293 216 293H84Q68 293 56.5 281.5Q45 270 45 253V77H28Q23 77 19.5 73.5Q16 70 16 65.5Q16 61 19.5 57.5Q23 54 28 54H94L99 24Q101 17 107 12Q113 7 120 7ZM113 110Q108 110 104.5 113.5Q101 117 101 122V225Q101 230 104.5 233.5Q108 237 112.5 237Q117 237 120.5 233.5Q124 230 124 225V122Q124 117 120.5 113.5Q117 110 113 110ZM188 110Q183 110 179.5 113.5Q176 117 176 122V225Q176 230 179.5 233.5Q183 237 187.5 237Q192 237 195.5 233.5Q199 230 199 225V122Q199 117 195.5 113.5Q192 110 188 110ZM117 54H183L178 30H122Z"/>');
var UnmuteFill = /* @__PURE__ */ createFillIcon("unmute", "0 0 300 300", "currentColor", '<path d="M136 35Q141 32 147 32.5Q153 33 157.5 37.5Q162 42 162 49V251Q162 258 157 262.5Q152 267 145.5 267.5Q139 268 134 263L75 204H33Q22 204 14.5 196.5Q7 189 7 178V122Q7 111 14.5 103.5Q22 96 33 96H75ZM209 47Q227 50 242.5 59.5Q258 69 269.5 83Q281 97 287 114.5Q293 132 293 150Q293 168 287 185.5Q281 203 269.5 217Q258 231 242 240.5Q226 250 209 253Q204 254 200 251.5Q196 249 195 244Q194 239 196.5 235Q199 231 204 230Q233 225 251.5 202Q270 179 270 150Q270 121 251.5 98.5Q233 76 204 70Q199 69 196.5 65Q194 61 195 56Q196 51 200 48.5Q204 46 209 47ZM196 112Q199 107 203.5 106Q208 105 212 107Q224 114 230.5 125.5Q237 137 237 150Q237 163 230.5 174.5Q224 186 212 193Q208 195 203.5 194Q199 193 196.5 188.5Q194 184 195 179.5Q196 175 201 172Q206 169 209.5 163Q213 157 213 150Q213 143 209.5 137Q206 131 201 128Q196 125 195 120.5Q194 116 196 112Z"/>');
var VerifiedFill = /* @__PURE__ */ createFillIcon("verified", "0 0 300 300", "currentColor", '<path d="M128 12Q137 4 150 4Q163 4 172 12L197 38H235Q247 39 254.5 47.5Q262 56 263 68V103L288 128Q296 137 296 150Q296 163 288 172L263 197L262 235Q261 246 253.5 253.5Q246 261 235 262L197 263L172 288Q163 296 150 296Q137 296 128 288L103 263H68Q56 262 47.5 254.5Q39 247 38 235V197L12 172Q4 163 4 150Q4 137 12 128L38 103V68Q38 55 46.5 46.5Q55 38 68 38H103ZM200 114Q197 110 192 110Q187 110 184 114L136 162L116 142Q113 138 108 138Q103 138 99.5 141.5Q96 145 96 150Q96 155 100 158L121 180Q127 186 136 186Q145 186 151 180L200 130Q204 127 204 122Q204 117 200 114Z"/>');
var VersionsFill = /* @__PURE__ */ createFillIcon("versions", "0 0 300 300", "currentColor", '<path d="M263 35Q275 35 284 44Q293 53 293 66V234Q293 247 284 256Q275 265 263 265H150Q137 265 128.5 256Q120 247 120 234V66Q120 53 128.5 44Q137 35 150 35ZM75 73Q80 73 83.5 76.5Q87 80 87 84V216Q87 220 83.5 223.5Q80 227 75 227Q70 227 66.5 223.5Q63 220 63 216V84Q63 80 66.5 76.5Q70 73 75 73ZM19 101Q24 101 27 104.5Q30 108 30 112V187Q30 192 27 195.5Q24 199 19 199Q14 199 10.5 195.5Q7 192 7 188V112Q7 108 10.5 104.5Q14 101 19 101Z"/>');
var VmFill = /* @__PURE__ */ createFillIcon("vm", "0 0 300 300", "currentColor", '<path d="M253 26Q266 26 275 35Q284 44 284 56V178Q284 191 275 200Q266 209 253 209H162V251H216Q220 251 223.5 254.5Q227 258 227 262.5Q227 267 223.5 270.5Q220 274 216 274H84Q80 274 76.5 270.5Q73 267 73 262.5Q73 258 76.5 254.5Q80 251 84 251H138V209H47Q34 209 25 200Q16 191 16 178V56Q16 44 25 35Q34 26 47 26Z"/>');
var WindowFill = /* @__PURE__ */ createFillIcon("window", "0 0 300 300", "currentColor", '<path d="M263 35Q275 35 284 44Q293 53 293 66V234Q293 247 284 256Q275 265 263 265H38Q25 265 16 256Q7 247 7 234V66Q7 53 16 44Q25 35 38 35ZM66 75Q58 75 52.5 80.5Q47 86 47 94Q47 102 52.5 107.5Q58 113 65.5 112.5Q73 112 78.5 107Q84 102 84 94Q84 86 78.5 80.5Q73 75 66 75ZM117 75Q110 75 104.5 80.5Q99 86 99 94Q99 102 104.5 107Q110 112 117.5 112Q125 112 130.5 107Q136 102 136 94Q136 86 130.5 80.5Q125 75 117 75ZM169 75Q161 75 155.5 80.5Q150 86 150 94Q150 102 155.5 107Q161 112 169 112Q177 112 182.5 107Q188 102 188 94Q188 86 182.5 80.5Q177 75 169 75Z"/>');
var WindowsFill = /* @__PURE__ */ createFillIcon("windows", "0 0 300 300", "currentColor", '<path d="M206 91Q219 91 228 100Q237 109 237 122V234Q237 247 228 256Q219 265 206 265H38Q25 265 16 256Q7 247 7 234V122Q7 109 16 100Q25 91 38 91ZM263 35Q275 35 284 44Q293 53 293 66V197Q293 202 289.5 205.5Q286 209 281 209Q276 209 273 205.5Q270 202 270 197V66Q270 63 267.5 61Q265 59 263 59H75Q70 59 66.5 55.5Q63 52 63 47Q63 42 66.5 38.5Q70 35 75 35Z"/>');
var XCircleFill = /* @__PURE__ */ createFillIcon("x-circle", "0 0 300 300", "currentColor", '<path d="M150 7Q189 7 222 26Q255 45 274 78Q293 111 293 150Q293 189 274 222Q255 255 222 274Q189 293 150 293Q111 293 78 274Q45 255 26 222Q7 189 7 150Q7 111 26 78Q45 45 78 26Q111 7 150 7ZM205 95Q202 91 197 91Q192 91 189 95L150 133L111 95Q108 91 103 91Q98 91 94.5 94.5Q91 98 91 103Q91 108 95 111L133 150L95 189Q91 192 91 197Q91 202 94.5 205.5Q98 209 103 209Q108 209 111 205L150 167L189 205Q192 209 197 209Q202 209 205.5 205.5Q209 202 209 197Q209 192 205 189L167 150L205 111Q209 108 209 103Q209 98 205 95Z"/>');
var YarnFill = /* @__PURE__ */ createFillIcon("yarn", "0 0 300 300", "currentColor", '<path d="M278 87Q292 114 293 144Q275 138 253 144Q235 148 217 158Q199 168 183.5 183.5Q168 199 158 217Q148 235 144 253Q138 275 144 293Q114 292 87 278Q86 245 101 209.5Q116 174 145 145Q174 116 209.5 101Q245 86 278 87ZM258 166Q278 162 292 168Q289 192 278.5 213Q268 234 251 251Q234 268 213 278.5Q192 289 168 292Q162 278 166 258Q170 244 178.5 229Q187 214 200.5 200.5Q214 187 229 178.5Q244 170 258 166ZM43 145Q74 143 104 158Q86 182 75.5 209.5Q65 237 64 264Q56 258 49 251Q29 231 18.5 206Q8 181 7 154Q24 146 43 145ZM47 78Q75 75 104 81.5Q133 88 158 103Q142 115 128 128L119 139Q81 119 42 121Q24 122 9 128Q13 104 24 82Q35 79 47 78ZM49 49Q76 21 113 11.5Q150 2 187 11.5Q224 21 251 49Q258 56 264 64Q221 66 180 89Q150 69 115 60Q80 51 44 55H43Z"/>');
var ZipperFill = /* @__PURE__ */ createFillIcon("zipper", "0 0 300 300", "currentColor", '<path d="M138 77H108Q103 77 99.5 80.5Q96 84 96 89Q96 94 99.5 97.5Q103 101 108 101H138V148H108Q103 148 99.5 151.5Q96 155 96 159.5Q96 164 99.5 167.5Q103 171 108 171H138V206Q138 211 141.5 214.5Q145 218 150 218Q155 218 158.5 214.5Q162 211 162 206V171H192Q197 171 200.5 167.5Q204 164 204 159.5Q204 155 200.5 151.5Q197 148 192 148H162V101H192Q197 101 200.5 97.5Q204 94 204 89Q204 84 200.5 80.5Q197 77 192 77H162V16H244Q260 16 272 28Q284 40 284 56V244Q284 260 272 272Q260 284 244 284H56Q40 284 28 272Q16 260 16 244V56Q16 40 28 28Q40 16 56 16H138Z"/>');
var ZoomInFill = /* @__PURE__ */ createFillIcon("zoom-in", "0 0 300 300", "currentColor", '<path d="M122 16Q93 16 69 30.5Q45 45 30.5 69Q16 93 16 122Q16 151 30.5 175Q45 199 69 213Q93 227 122 227Q159 227 188 204L254 271Q258 274 262.5 274Q267 274 270.5 270.5Q274 267 274 262.5Q274 258 271 254L204 188Q227 159 227 122Q227 93 213 69Q199 45 175 30.5Q151 16 122 16ZM122 73Q127 73 130.5 76.5Q134 80 134 84V110H159Q164 110 167.5 113.5Q171 117 171 122Q171 127 167.5 130.5Q164 134 159 134H134V159Q134 164 130.5 167.5Q127 171 122 171Q117 171 113.5 167.5Q110 164 110 159V134H84Q79 134 76 130.5Q73 127 73 122Q73 117 76 113.5Q79 110 84 110H110V84Q110 80 113.5 76.5Q117 73 122 73Z"/>');
var ZoomOutFill = /* @__PURE__ */ createFillIcon("zoom-out", "0 0 300 300", "currentColor", '<path d="M122 16Q151 16 175 30.5Q199 45 213 69Q227 93 227 122Q227 159 204 188L271 254Q274 258 274 262.5Q274 267 270.5 270.5Q267 274 262.5 274Q258 274 254 271L188 204Q159 227 122 227Q93 227 69 213Q45 199 30.5 175Q16 151 16 122Q16 93 30.5 69Q45 45 69 30.5Q93 16 122 16ZM84 110Q79 110 75.5 113.5Q72 117 72 122Q72 127 75.5 130.5Q79 134 84 134H159Q164 134 167.5 130.5Q171 127 171 122Q171 117 167.5 113.5Q164 110 159 110Z"/>');
var LogoCursor = /* @__PURE__ */ createLogoIcon("logo-cursor", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 0.76L14.33 4.48L14.33 11.52L8 15.24L1.67 11.52L1.67 4.48Z"/> <path d="M3.71 5.51L12.29 5.51"/> <path d="M12.29 5.51L8 12.91"/> <path d="M3.71 5.51L8 8.04"/> <path d="M8 8.04L8 12.91"/> </g>');
var LogoGithubActions = /* @__PURE__ */ createLogoIcon("logo-github-actions", "0 0 16 16", "none", '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"> <path d="M4.49 5.99L4.49 15.01"/> <path d="M4.49 10.51L13.54 10.51"/> <path d="M4.49 15.01L13.54 15.01"/> <circle cx="4.51" cy="3.49" r="2.51"/> </g>');
var LogoGithub = /* @__PURE__ */ createLogoIcon("logo-github", "0 0 16 16", "currentColor", '<path d="M8 0.37Q5.92 0.37 4.16 1.41Q2.4 2.45 1.39 4.21Q0.37 5.97 0.37 8.05Q0.37 9.76 1.04 11.23Q1.71 12.69 2.91 13.79Q4.11 14.88 5.6 15.36Q5.87 15.41 6 15.28Q6.13 15.15 6.13 14.99L6.08 13.55Q5.39 13.71 4.88 13.63Q4.37 13.55 4 13.28Q3.79 13.12 3.63 12.85L3.52 12.64Q3.31 12.11 2.99 11.73Q2.83 11.57 2.67 11.52Q2.4 11.31 2.4 11.2Q2.4 11.09 2.56 11.09L2.72 11.04Q3.2 11.09 3.63 11.47Q3.79 11.68 3.89 11.84Q4.37 12.59 5.12 12.69Q5.6 12.75 6.13 12.48Q6.24 11.79 6.61 11.47Q5.07 11.31 4.27 10.61Q3.15 9.65 3.15 7.68Q3.15 6.45 3.95 5.6Q3.79 5.28 3.79 4.91Q3.73 4.21 4 3.57L4.21 3.52Q4.53 3.57 4.91 3.68Q5.44 3.89 6.08 4.37Q7.04 4.11 8 4.11Q8.96 4.11 9.92 4.37Q10.56 3.89 11.09 3.68Q11.47 3.57 11.79 3.52L12 3.57Q12.27 4.21 12.21 4.91Q12.21 5.28 12.11 5.6Q12.85 6.45 12.85 7.68Q12.85 9.65 11.79 10.61Q10.93 11.25 9.39 11.47Q9.92 11.89 9.92 12.85L9.87 14.99Q9.87 15.15 10 15.28Q10.13 15.41 10.4 15.36Q11.89 14.88 13.09 13.79Q14.29 12.69 14.96 11.23Q15.63 9.76 15.63 8.05Q15.63 5.97 14.61 4.21Q13.6 2.45 11.84 1.41Q10.08 0.37 8 0.37Z"/>');
var LogoAzureDevops = /* @__PURE__ */ createLogoIcon("logo-azure-devops", "0 0 16 16", "currentColor", '<path d="M15.15 3.52V12.21L11.57 15.15L6.03 13.12V15.09L2.93 11.04L12 11.73V3.95ZM12.11 4 6.99 0.85V2.93L2.29 4.27L0.85 6.08V10.19L2.88 11.09V5.81Z"/>');
var LogoAzure = /* @__PURE__ */ createLogoIcon("logo-azure", "0 0 16 16", "currentColor", '<path d="M15.09 13.49 11.25 1.92Q11.15 1.6 10.88 1.41Q10.61 1.23 10.29 1.23H5.71Q5.39 1.23 5.15 1.41Q4.91 1.6 4.8 1.92L0.91 13.49Q0.8 13.71 0.85 13.95Q0.91 14.19 1.04 14.37Q1.17 14.56 1.39 14.67Q1.6 14.77 1.87 14.77H4.69Q5.01 14.72 5.25 14.56Q5.49 14.4 5.6 14.08L6.19 12.37L9.07 14.56Q9.33 14.77 9.65 14.77H14.19Q14.4 14.77 14.61 14.67Q14.83 14.56 14.96 14.37Q15.09 14.19 15.15 13.95Q15.2 13.71 15.09 13.49ZM9.71 14.13Q9.6 14.13 9.49 14.03L3.95 9.92H6.83L7.89 7.31L10.08 13.71Q10.08 13.76 10.05 13.84Q10.03 13.92 9.97 14Q9.92 14.08 9.84 14.11Q9.76 14.13 9.71 14.13ZM14.19 14.13H10.61Q10.72 13.81 10.61 13.49L6.72 1.92H10.29Q10.4 1.92 10.48 1.97Q10.56 2.03 10.61 2.13L14.51 13.71Q14.51 13.76 14.51 13.84Q14.51 13.92 14.45 13.97Q14.4 14.03 14.32 14.08Q14.24 14.13 14.19 14.13Z"/>');
var LogoFigma = /* @__PURE__ */ createLogoIcon("logo-figma", "0 0 16 16", "currentColor", '<path d="M5.55 6.08Q4.75 6.08 4.19 6.64Q3.63 7.2 3.63 8Q3.63 8.8 4.19 9.36Q4.75 9.92 5.55 9.92H7.52V6.08ZM10.4 5.17H10.45Q11.25 5.17 11.81 4.59Q12.37 4 12.37 3.23Q12.37 2.45 11.81 1.89Q11.25 1.33 10.45 1.33H8.48V5.17ZM12 5.6Q12.59 5.23 12.93 4.59Q13.28 3.95 13.28 3.25Q13.28 2.03 12.45 1.2Q11.63 0.37 10.45 0.37H5.55Q4.37 0.37 3.55 1.2Q2.72 2.03 2.72 3.25Q2.72 3.95 3.07 4.59Q3.41 5.23 4 5.6Q3.41 6.03 3.07 6.64Q2.72 7.25 2.72 8Q2.72 8.75 3.07 9.36Q3.41 9.97 4 10.4Q3.41 10.77 3.07 11.41Q2.72 12.05 2.72 12.75Q2.72 13.97 3.55 14.8Q4.37 15.63 5.57 15.63Q6.77 15.63 7.63 14.77Q8.48 13.92 8.48 12.75V10.13Q9.28 10.83 10.4 10.83H10.45Q11.63 10.83 12.45 10Q13.28 9.17 13.28 8Q13.28 7.25 12.93 6.64Q12.59 6.03 12 5.6ZM10.45 6.08H10.4Q9.6 6.08 9.04 6.64Q8.48 7.2 8.48 8Q8.48 8.8 9.04 9.36Q9.6 9.92 10.4 9.92H10.45Q11.25 9.92 11.81 9.36Q12.37 8.8 12.37 8Q12.37 7.2 11.81 6.64Q11.25 6.08 10.45 6.08ZM3.63 12.75Q3.63 12 4.19 11.41Q4.75 10.83 5.55 10.83H7.52V12.75Q7.52 13.55 6.96 14.11Q6.4 14.67 5.6 14.67Q4.8 14.67 4.21 14.11Q3.63 13.55 3.63 12.75ZM7.52 5.17H5.55Q4.75 5.17 4.19 4.59Q3.63 4 3.63 3.23Q3.63 2.45 4.19 1.89Q4.75 1.33 5.55 1.33H7.52Z"/>');
var LogoGitlab = /* @__PURE__ */ createLogoIcon("logo-gitlab", "0 0 16 16", "currentColor", '<path d="M15.25 6.19V6.13L13.17 0.8Q13.12 0.64 12.99 0.56Q12.85 0.48 12.67 0.48Q12.48 0.48 12.35 0.59Q12.21 0.69 12.16 0.85L10.77 5.07H5.23L3.84 0.85Q3.79 0.69 3.65 0.59Q3.52 0.48 3.33 0.48Q3.15 0.48 3.01 0.56Q2.88 0.64 2.83 0.8L0.75 6.19Q0.32 7.36 0.67 8.59Q1.01 9.81 2.03 10.56L7.63 14.77Q7.79 14.93 8 14.93Q8.21 14.93 8.37 14.77L13.97 10.56Q14.99 9.81 15.33 8.59Q15.68 7.36 15.25 6.19Z"/>');
var LogoJira = /* @__PURE__ */ createLogoIcon("logo-jira", "0 0 16 16", "currentColor", '<path d="M7.73 7.73Q8 7.73 8.16 7.89Q8.32 8.05 8.32 8.32V15.04Q7.47 15.04 6.75 14.64Q6.03 14.24 5.6 13.52Q5.17 12.8 5.17 12V10.77H3.89Q3.04 10.77 2.32 10.37Q1.6 9.97 1.17 9.25Q0.75 8.53 0.75 7.73ZM11.2 4.32Q11.47 4.32 11.63 4.51Q11.79 4.69 11.79 4.91V11.68Q10.93 11.68 10.21 11.25Q9.49 10.83 9.07 10.13Q8.64 9.44 8.64 8.59V7.41H7.36Q6.51 7.41 5.79 6.99Q5.07 6.56 4.64 5.87Q4.21 5.17 4.21 4.32ZM14.67 0.96Q14.88 0.96 15.07 1.12Q15.25 1.28 15.25 1.55V8.27Q14.4 8.27 13.68 7.87Q12.96 7.47 12.53 6.75Q12.11 6.03 12.11 5.23V4H10.83Q9.97 4 9.23 3.6Q8.48 3.2 8.08 2.51Q7.68 1.81 7.68 0.96Z"/>');
var LogoLinear = /* @__PURE__ */ createLogoIcon("logo-linear", "0 0 16 16", "currentColor", '<path d="M0.59 9.76Q0.53 9.65 0.64 9.6Q0.75 9.55 0.8 9.6L6.4 15.2Q6.45 15.25 6.4 15.36Q6.35 15.47 6.24 15.41Q4.16 14.93 2.61 13.39Q1.07 11.84 0.59 9.76ZM0.37 7.52Q0.37 7.57 0.43 7.63L8.37 15.57Q8.43 15.63 8.48 15.63Q9.01 15.57 9.55 15.47Q9.6 15.47 9.63 15.39Q9.65 15.31 9.6 15.25L0.75 6.4Q0.69 6.35 0.61 6.37Q0.53 6.4 0.53 6.45Q0.43 6.99 0.37 7.52ZM1.01 4.91Q0.96 5.01 1.07 5.07L10.93 14.93Q10.99 15.04 11.09 14.99Q11.52 14.83 11.89 14.56Q11.95 14.56 11.95 14.48Q11.95 14.4 11.89 14.35L1.65 4.11Q1.6 4.05 1.52 4.05Q1.44 4.05 1.44 4.11Q1.17 4.48 1.01 4.91ZM2.29 3.15Q2.19 3.04 2.29 2.93Q3.36 1.71 4.85 1.04Q6.35 0.37 8 0.37Q10.08 0.37 11.81 1.41Q13.55 2.45 14.59 4.19Q15.63 5.92 15.63 8Q15.63 9.65 14.96 11.15Q14.29 12.64 13.07 13.71Q12.96 13.81 12.85 13.71Z"/>');
var LogoMarkdown = /* @__PURE__ */ createLogoIcon("logo-markdown", "0 0 16 16", "currentColor", '<path d="M14.51 3.31Q14.99 3.31 15.31 3.63Q15.63 3.95 15.63 4.43V11.57Q15.63 12.05 15.31 12.37Q14.99 12.69 14.51 12.69H1.49Q1.01 12.69 0.69 12.37Q0.37 12.05 0.37 11.57V4.43Q0.37 3.95 0.69 3.63Q1.01 3.31 1.49 3.31ZM1.49 4.05Q1.33 4.05 1.23 4.16Q1.12 4.27 1.12 4.43V11.57Q1.12 11.73 1.23 11.84Q1.33 11.95 1.49 11.95H14.51Q14.67 11.95 14.77 11.84Q14.88 11.73 14.88 11.57V4.43Q14.88 4.27 14.77 4.16Q14.67 4.05 14.51 4.05ZM5.49 7.36 6.99 5.49H8.43V10.51H6.99V7.63L5.49 9.49L4.05 7.63V10.51H2.56V5.49H4.05ZM12.48 8.05H13.92L11.73 10.51L9.55 8.05H10.99V5.49H12.48Z"/>');
var LogoMicrosoftTeams = /* @__PURE__ */ createLogoIcon("logo-microsoft-teams", "0 0 16 16", "currentColor", '<path d="M6.56 0.75Q5.71 0.75 5.09 1.36Q4.48 1.97 4.48 2.85Q4.48 3.73 5.09 4.35Q5.71 4.96 6.56 4.96Q7.41 4.96 8.03 4.35Q8.64 3.73 8.64 2.85Q8.64 1.97 8.03 1.36Q7.41 0.75 6.56 0.75ZM11.89 2.03Q11.15 2.03 10.64 2.56Q10.13 3.09 10.13 3.81Q10.13 4.53 10.64 5.07Q11.15 5.6 11.89 5.6Q12.64 5.6 13.15 5.07Q13.65 4.53 13.65 3.81Q13.65 3.09 13.15 2.56Q12.64 2.03 11.89 2.03ZM5.17 5.92Q4.43 5.92 3.87 6.37Q3.31 6.83 3.09 7.52H6.08Q6.83 7.52 7.33 8.03Q7.84 8.53 7.84 9.28V12.85Q7.84 13.55 7.33 14.08Q6.83 14.61 6.08 14.61H4.59Q5.49 15.25 6.61 15.25H10.99Q10.56 14.88 10.35 14.37Q10.13 13.87 10.13 13.33V8.05Q10.13 7.2 9.49 6.56Q8.85 5.92 7.95 5.92ZM10.29 6.56Q10.77 7.25 10.77 8.05V13.33Q10.77 14.13 11.33 14.69Q11.89 15.25 12.69 15.25Q13.49 15.25 14.03 14.69Q14.56 14.13 14.56 13.33V8.75Q14.56 7.84 13.92 7.2Q13.28 6.56 12.37 6.56ZM2.56 8.16Q2.08 8.16 1.76 8.48Q1.44 8.8 1.44 9.28V12.85Q1.44 13.28 1.76 13.63Q2.08 13.97 2.56 13.97H6.08Q6.56 13.97 6.88 13.63Q7.2 13.28 7.2 12.85V9.28Q7.2 8.8 6.88 8.48Q6.56 8.16 6.08 8.16ZM3.09 9.44H5.55V10.03H4.69V12.69H3.95V10.03H3.09Z"/>');
var LogoNotion = /* @__PURE__ */ createLogoIcon("logo-notion", "0 0 16 16", "currentColor", '<path d="M10.03 0.59 1.76 1.17Q0.85 1.28 0.85 2.19V11.25Q0.85 11.79 1.39 12.48L3.31 14.99Q3.52 15.25 3.79 15.36Q4.05 15.47 4.53 15.41L14.08 14.88Q14.67 14.83 14.91 14.56Q15.15 14.29 15.15 13.81V3.63Q15.15 3.41 15.04 3.28Q14.93 3.15 14.61 2.93L11.89 1.01Q11.47 0.69 11.12 0.61Q10.77 0.53 10.03 0.59ZM4.75 3.47Q4.11 3.52 3.87 3.47Q3.63 3.41 3.31 3.15L2.19 2.29Q2.13 2.19 2.19 2.11Q2.24 2.03 2.45 1.97L10.35 1.39Q10.77 1.39 11.15 1.49Q11.36 1.6 11.63 1.76L12.96 2.77Q13.07 2.77 13.09 2.88Q13.12 2.99 13.01 2.99ZM3.84 13.71V5.07Q3.84 4.8 3.95 4.67Q4.05 4.53 4.27 4.48L13.65 3.95Q14.13 3.89 14.13 4.48V13.07Q14.13 13.39 14.03 13.57Q13.92 13.76 13.55 13.81L4.59 14.29Q4.16 14.35 4 14.19Q3.84 14.03 3.84 13.71ZM12.69 5.55Q12.75 5.76 12.69 5.92Q12.64 6.08 12.43 6.08L12 6.19V12.53Q11.41 12.85 11.04 12.85Q10.67 12.85 10.51 12.75Q10.35 12.64 10.08 12.27L7.25 7.84V12.16L8.11 12.32V12.48Q8.05 12.64 7.89 12.75Q7.73 12.85 7.41 12.85L5.39 12.96Q5.39 12.85 5.44 12.69Q5.49 12.53 5.6 12.53L6.13 12.37V6.67L5.39 6.61Q5.39 6.4 5.49 6.19Q5.6 5.97 5.92 5.92L8.05 5.81L10.99 10.29V6.35L10.24 6.24Q10.19 6.03 10.32 5.84Q10.45 5.65 10.72 5.65Z"/>');
var LogoPython = /* @__PURE__ */ createLogoIcon("logo-python", "0 0 16 16", "currentColor", '<path d="M13.39 4.32Q14.13 4.32 14.72 4.96Q15.52 5.92 15.52 8.05Q15.52 9.97 14.67 10.93Q14.08 11.63 13.07 11.63H7.95V12.11H11.63V13.87Q11.63 14.4 11.15 14.77Q10.29 15.52 8.08 15.52Q5.87 15.52 4.96 14.77Q4.32 14.29 4.32 13.49V10.19Q4.32 9.07 5.17 8.59Q5.71 8.21 6.35 8.21H9.97Q11.15 8.21 11.68 7.47Q12.11 6.88 12.11 6.08V4.32ZM10.03 13.01Q9.76 13.01 9.57 13.23Q9.39 13.44 9.39 13.71Q9.39 13.97 9.57 14.16Q9.76 14.35 10.03 14.35Q10.29 14.35 10.51 14.16Q10.72 13.97 10.69 13.71Q10.67 13.44 10.48 13.23Q10.29 13.01 10.03 13.01ZM8 0.48Q10.29 0.48 11.15 1.33Q11.68 1.81 11.68 2.51V5.81Q11.68 6.93 10.83 7.41Q10.29 7.79 9.65 7.79H6.03Q4.85 7.79 4.32 8.53Q3.89 9.12 3.89 9.92V11.68H2.61Q1.76 11.68 1.17 10.83Q0.48 9.87 0.48 7.92Q0.48 5.97 1.33 5.07Q1.92 4.37 2.93 4.37H8.05V3.89H4.37V2.13Q4.37 1.6 4.85 1.23Q5.71 0.48 8 0.48ZM5.97 1.65Q5.71 1.65 5.49 1.84Q5.28 2.03 5.31 2.29Q5.33 2.56 5.52 2.77Q5.71 2.99 5.97 2.99Q6.24 2.99 6.43 2.77Q6.61 2.56 6.61 2.29Q6.61 2.03 6.43 1.84Q6.24 1.65 5.97 1.65Z"/>');
var LogoSentry = /* @__PURE__ */ createLogoIcon("logo-sentry", "0 0 16 16", "currentColor", '<path d="M9.23 1.87Q9.01 1.55 8.69 1.36Q8.37 1.17 8 1.17Q7.63 1.17 7.28 1.36Q6.93 1.55 6.77 1.87L4.69 5.39Q7.09 6.56 8.56 8.77Q10.03 10.99 10.24 13.65H8.8Q8.59 11.36 7.31 9.47Q6.03 7.57 4 6.61L2.08 9.87Q3.25 10.35 4 11.36Q4.75 12.37 4.96 13.65H1.65L1.55 13.6L1.49 13.49L1.44 13.39L1.49 13.28L2.4 11.73Q1.92 11.36 1.33 11.15L0.43 12.69Q0.32 12.96 0.27 13.23Q0.21 13.49 0.29 13.76Q0.37 14.03 0.56 14.27Q0.75 14.51 1.01 14.67Q1.28 14.83 1.65 14.83H6.19Q6.29 13.23 5.63 11.81Q4.96 10.4 3.68 9.44L4.43 8.21Q6.03 9.33 6.88 11.09Q7.73 12.85 7.63 14.83H11.41Q11.57 11.84 10.21 9.2Q8.85 6.56 6.35 4.96L7.79 2.45Q7.84 2.4 7.92 2.37Q8 2.35 8.11 2.4Q8.21 2.45 12.43 9.71L14.51 13.28Q14.56 13.33 14.56 13.41Q14.56 13.49 14.53 13.55Q14.51 13.6 14.45 13.63Q14.4 13.65 14.29 13.65H12.85Q12.85 14.24 12.85 14.83H14.29Q14.61 14.83 14.88 14.72Q15.15 14.61 15.33 14.43Q15.52 14.24 15.63 13.97Q15.73 13.71 15.73 13.36Q15.73 13.01 15.57 12.69Z"/>');
var LogoSlack = /* @__PURE__ */ createLogoIcon("logo-slack", "0 0 16 16", "currentColor", '<path d="M6.03 8.43Q6.67 8.43 7.15 8.88Q7.63 9.33 7.63 9.97V13.92Q7.63 14.56 7.15 15.04Q6.67 15.52 6.03 15.52Q5.39 15.52 4.91 15.04Q4.43 14.56 4.43 13.92V9.97Q4.43 9.33 4.91 8.88Q5.39 8.43 6.03 8.43ZM9.97 12.32Q10.61 12.32 11.09 12.8Q11.57 13.28 11.57 13.92Q11.57 14.56 11.09 15.04Q10.61 15.52 9.97 15.52Q9.33 15.52 8.85 15.04Q8.37 14.56 8.37 13.92V12.32ZM3.68 9.97Q3.68 10.61 3.2 11.09Q2.72 11.57 2.08 11.57Q1.44 11.57 0.99 11.09Q0.53 10.61 0.53 9.97Q0.53 9.33 0.99 8.88Q1.44 8.43 2.08 8.43H3.68ZM13.92 8.43Q14.56 8.43 15.04 8.88Q15.52 9.33 15.52 9.97Q15.52 10.61 15.04 11.09Q14.56 11.57 13.92 11.57H9.97Q9.33 11.57 8.85 11.09Q8.37 10.61 8.37 9.97Q8.37 9.33 8.85 8.88Q9.33 8.43 9.97 8.43ZM6.03 4.48Q6.67 4.48 7.15 4.93Q7.63 5.39 7.63 6.03Q7.63 6.67 7.15 7.15Q6.67 7.63 6.03 7.63H2.08Q1.44 7.63 0.96 7.15Q0.48 6.67 0.48 6.03Q0.48 5.39 0.96 4.93Q1.44 4.48 2.08 4.48ZM9.97 0.48Q10.61 0.48 11.09 0.96Q11.57 1.44 11.57 2.08V6.03Q11.57 6.67 11.09 7.15Q10.61 7.63 9.97 7.63Q9.33 7.63 8.85 7.15Q8.37 6.67 8.37 6.03V2.08Q8.37 1.44 8.85 0.96Q9.33 0.48 9.97 0.48ZM13.92 4.48Q14.56 4.48 15.01 4.93Q15.47 5.39 15.47 6.03Q15.47 6.67 15.01 7.15Q14.56 7.63 13.92 7.63H12.32V6.03Q12.32 5.39 12.8 4.93Q13.28 4.48 13.92 4.48ZM6.03 0.48Q6.67 0.48 7.15 0.96Q7.63 1.44 7.63 2.08V3.68H6.03Q5.39 3.68 4.91 3.2Q4.43 2.72 4.43 2.08Q4.43 1.44 4.91 0.96Q5.39 0.48 6.03 0.48Z"/>');
var LogoVscode = /* @__PURE__ */ createLogoIcon("logo-vscode", "0 0 16 16", "currentColor", '<path d="M11.36 14.93Q11.04 15.09 10.67 14.93Q10.51 14.88 10.4 14.72L4.85 9.71L2.45 11.52Q2.29 11.63 2.08 11.63Q1.87 11.63 1.71 11.47L0.96 10.77Q0.75 10.61 0.75 10.35Q0.75 10.08 0.96 9.92L3.04 8L0.96 6.08Q0.75 5.92 0.75 5.65Q0.75 5.39 0.96 5.23L1.71 4.53Q1.87 4.37 2.08 4.37Q2.29 4.37 2.45 4.48L4.85 6.29L10.51 1.17Q10.67 1.01 10.91 0.99Q11.15 0.96 11.36 1.07L14.24 2.51Q14.51 2.61 14.64 2.83Q14.77 3.04 14.77 3.25V8.53H11.25V4.8L7.04 8L11.25 11.2V8.53H14.77V12.75Q14.77 12.96 14.64 13.17Q14.51 13.39 14.24 13.49Z"/>');
var LogoX = /* @__PURE__ */ createLogoIcon("logo-x", "0 0 16 16", "currentColor", '<path d="M9.28 6.99 14.19 1.23H13.01L8.75 6.24L5.33 1.23H1.39L6.56 8.75L1.39 14.77H2.56L7.09 9.49L10.67 14.77H14.61L9.28 6.99ZM7.68 8.8 7.15 8.05 2.99 2.13H4.75L13.01 13.92H11.2Z"/>');
var LogoAi21 = /* @__PURE__ */ createLogoIcon("logo-ai21", "0 0 16 16", "currentColor", '<path d="M4.72,11.26l-0.24,-0.78h-2.21l-0.24,0.78h-1.53l2.22,-6.38h1.32l2.24,6.38zM3.38,6.7l-0.76,2.63h1.51zM6.45,4.88h1.45v6.38h-1.45zM8.3,9.96c0.07,-0.32 0.18,-0.62 0.34,-0.89c0.14,-0.23 0.31,-0.44 0.52,-0.62c0.21,-0.18 0.43,-0.34 0.66,-0.48c0.18,-0.11 0.35,-0.22 0.51,-0.32c0.14,-0.09 0.28,-0.19 0.41,-0.31c0.11,-0.1 0.21,-0.21 0.28,-0.34c0.07,-0.13 0.1,-0.28 0.1,-0.42c0,-0.26 -0.07,-0.44 -0.2,-0.55c-0.14,-0.11 -0.32,-0.17 -0.51,-0.17c-0.21,-0.01 -0.41,0.07 -0.56,0.21c-0.15,0.14 -0.23,0.38 -0.23,0.72h-1.43c0,-0.28 0.05,-0.55 0.15,-0.81c0.1,-0.25 0.24,-0.47 0.43,-0.65c0.2,-0.19 0.43,-0.34 0.69,-0.43c0.3,-0.11 0.62,-0.16 0.94,-0.16c0.27,0 0.55,0.04 0.81,0.11c0.25,0.07 0.48,0.19 0.68,0.35c0.2,0.16 0.36,0.37 0.47,0.6c0.12,0.27 0.18,0.57 0.17,0.87c0,0.25 -0.05,0.5 -0.17,0.73c-0.11,0.21 -0.25,0.41 -0.41,0.58c-0.16,0.17 -0.34,0.32 -0.53,0.45c-0.19,0.13 -0.36,0.24 -0.51,0.33c-0.21,0.15 -0.39,0.27 -0.53,0.38c-0.12,0.09 -0.23,0.19 -0.33,0.3c-0.08,0.08 -0.14,0.18 -0.17,0.28c-0.03,0.11 -0.05,0.22 -0.05,0.34h2.66v1.2h-4.31c-0.01,-0.44 0.03,-0.88 0.12,-1.3zM12.76,6c0.25,0.01 0.5,-0.02 0.74,-0.07c0.16,-0.03 0.32,-0.1 0.45,-0.2c0.11,-0.09 0.18,-0.21 0.22,-0.35c0.04,-0.16 0.07,-0.33 0.06,-0.5h1.27v6.39h-1.46v-4.22h-1.28z"/>');
var LogoAmazon = /* @__PURE__ */ createLogoIcon("logo-amazon", "0 0 16 16", "currentColor", '<path d="M0.53,11.76c0.04,-0.07 0.12,-0.08 0.22,-0.01c2.27,1.32 4.75,1.98 7.42,1.98c1.78,0 3.54,-0.33 5.28,-1l0.2,-0.09c0.09,-0.04 0.15,-0.06 0.18,-0.08c0.14,-0.05 0.24,-0.03 0.33,0.08c0.07,0.11 0.06,0.21 -0.07,0.3c-0.16,0.12 -0.37,0.26 -0.63,0.41c-0.78,0.46 -1.65,0.82 -2.62,1.08c-2.26,0.61 -4.66,0.48 -6.84,-0.36c-1.25,-0.49 -2.4,-1.2 -3.39,-2.09c-0.06,-0.05 -0.09,-0.09 -0.09,-0.14c0,-0.03 0.01,-0.06 0.03,-0.08zM4.63,7.88c0,-0.63 0.15,-1.16 0.46,-1.61c0.31,-0.44 0.73,-0.78 1.27,-1.01c0.5,-0.21 1.1,-0.36 1.82,-0.45c0.24,-0.03 0.65,-0.06 1.2,-0.11v-0.23c0,-0.58 -0.07,-0.97 -0.19,-1.17c-0.19,-0.27 -0.49,-0.41 -0.9,-0.41h-0.11c-0.3,0.03 -0.56,0.12 -0.78,0.29c-0.22,0.17 -0.36,0.39 -0.42,0.68c-0.04,0.19 -0.13,0.29 -0.27,0.32l-1.57,-0.2c-0.15,-0.04 -0.23,-0.11 -0.23,-0.24c0,-0.03 0,-0.06 0.01,-0.09c0.15,-0.81 0.53,-1.41 1.14,-1.8c0.61,-0.38 1.31,-0.61 2.12,-0.66h0.34c1.03,0 1.85,0.27 2.43,0.81c0.08,0.09 0.17,0.19 0.25,0.3c0.07,0.1 0.14,0.2 0.18,0.28c0.05,0.08 0.09,0.21 0.12,0.36c0.04,0.16 0.07,0.26 0.08,0.32c0.02,0.06 0.04,0.19 0.05,0.38c0.01,0.2 0.01,0.31 0.01,0.35v3.3c0,0.23 0.04,0.45 0.1,0.65c0.07,0.2 0.13,0.34 0.2,0.42l0.32,0.42c0.06,0.08 0.08,0.16 0.08,0.22c0,0.07 -0.04,0.14 -0.11,0.2c-0.75,0.66 -1.16,1.01 -1.23,1.07c-0.1,0.08 -0.23,0.09 -0.39,0.03c-0.12,-0.1 -0.23,-0.2 -0.33,-0.31l-0.19,-0.22c-0.07,-0.09 -0.13,-0.17 -0.2,-0.26l-0.19,-0.27c-0.51,0.55 -1,0.9 -1.5,1.04c-0.31,0.09 -0.68,0.14 -1.14,0.14c-0.69,0 -1.27,-0.21 -1.72,-0.65c-0.45,-0.43 -0.67,-1.04 -0.67,-1.84l-0.03,-0.05zM6.98,7.6c0,0.35 0.09,0.64 0.27,0.85c0.18,0.21 0.42,0.32 0.72,0.32c0.03,0 0.07,0 0.12,-0.01c0.06,-0.01 0.08,-0.01 0.1,-0.01c0.38,-0.1 0.67,-0.35 0.89,-0.74c0.1,-0.17 0.18,-0.36 0.22,-0.57c0.06,-0.2 0.07,-0.37 0.08,-0.5c0.01,-0.12 0.01,-0.34 0.01,-0.63v-0.34c-0.52,0 -0.93,0.04 -1.2,0.11c-0.8,0.22 -1.2,0.73 -1.2,1.52l-0.02,-0.01zM12.7,11.99c0.02,-0.04 0.05,-0.07 0.08,-0.11c0.23,-0.15 0.45,-0.26 0.66,-0.31c0.33,-0.08 0.67,-0.13 1.01,-0.15c0.09,-0.01 0.17,0 0.26,0.02c0.41,0.04 0.66,0.1 0.73,0.21c0.04,0.06 0.06,0.14 0.06,0.24v0.09c0,0.32 -0.09,0.69 -0.26,1.12c-0.17,0.43 -0.41,0.78 -0.72,1.05c-0.05,0.04 -0.09,0.06 -0.12,0.06c-0.02,0 -0.04,0 -0.06,-0.01c-0.06,-0.03 -0.07,-0.07 -0.04,-0.15c0.34,-0.79 0.5,-1.34 0.5,-1.65c0,-0.09 -0.02,-0.17 -0.05,-0.21c-0.09,-0.1 -0.34,-0.16 -0.76,-0.16c-0.15,0 -0.33,0.01 -0.54,0.03c-0.23,0.03 -0.44,0.06 -0.62,0.08c-0.06,0 -0.09,-0.01 -0.11,-0.03c-0.02,-0.02 -0.02,-0.03 -0.01,-0.05c0,-0.01 0,-0.02 0.01,-0.04v-0.04z"/>');
var LogoAmazonS3 = /* @__PURE__ */ createLogoIcon("logo-amazon-s3", "0 0 16 16", "currentColor", '<path d="M13.64,8.54C13.67,8.55 13.69,8.55 13.71,8.56C13.75,8.59 13.9,8.69 13.71,8.56C13.8,8.58 13.73,8.56 13.7,8.55C13.69,8.54 13.67,8.53 13.65,8.52L13.64,8.54ZM13.7,8.55C13.69,8.55 13.68,8.55 13.7,8.55C13.7,8.55 13.7,8.55 13.7,8.55ZM11.87,13.52L12.44,9.35C10.91,8.86 9.07,8.03 8,7.52C7.89,7.56 7.81,7.59 7.67,7.59C7.44,7.59 7.19,7.48 7.05,7.33C6.9,7.18 6.79,6.94 6.79,6.71C6.79,6.49 6.91,6.24 7.05,6.1C7.2,5.95 7.44,5.84 7.67,5.84C7.89,5.84 8.14,5.95 8.28,6.1C8.43,6.24 8.48,6.39 8.52,6.57C9.46,7.01 11.13,7.76 12.59,8.25L13.09,4.5C13,4.55 12.92,4.58 12.85,4.61C12.84,4.61 12.83,4.62 12.82,4.62C12.81,4.61 12.78,4.63 12.71,4.66C12.72,4.66 12.73,4.65 12.74,4.65C12.64,4.69 12.52,4.73 12.42,4.76C12.41,4.77 12.39,4.77 12.38,4.77C12.37,4.77 12.36,4.78 12.35,4.78C12.22,4.82 12.09,4.86 11.95,4.9L11.86,4.93C11.74,4.96 11.63,4.98 11.52,5.01L11.39,5.04C11.26,5.07 11.11,5.1 10.98,5.12L10.92,5.13C10.76,5.16 10.6,5.19 10.44,5.21C10.45,5.21 10.46,5.2 10.47,5.2C10.4,5.22 10.35,5.22 10.34,5.22C10.21,5.24 10.07,5.26 9.95,5.27L9.8,5.29C9.66,5.3 9.5,5.32 9.34,5.33L9.29,5.33C9.12,5.35 8.95,5.36 8.79,5.37L8.65,5.38C8.09,5.41 7.5,5.42 6.93,5.4C6.8,5.39 6.67,5.39 6.54,5.38L6.39,5.37C6.21,5.36 6.05,5.34 5.89,5.33C5.88,5.33 5.87,5.33 5.86,5.33L5.82,5.32C5.68,5.31 5.53,5.3 5.38,5.28L5.23,5.27C5.11,5.25 4.99,5.24 4.86,5.22C4.85,5.21 4.78,5.21 4.71,5.19C4.56,5.16 4.43,5.15 4.27,5.12L4.19,5.11C4.03,5.07 3.83,5.04 3.66,5C3.56,4.97 3.45,4.95 3.33,4.92L3.22,4.89C3.09,4.85 2.95,4.81 2.83,4.77C2.78,4.76 2.76,4.75 2.75,4.74C2.65,4.71 2.55,4.68 2.45,4.64L2.34,4.6C2.26,4.57 2.17,4.54 2.09,4.5L3.31,13.52C3.31,13.53 3.31,13.54 3.31,13.55C3.31,13.57 3.31,13.58 3.31,13.6C3.31,13.6 3.33,13.61 3.51,13.71C3.7,13.81 3.98,13.92 4.35,14.03C5.11,14.25 6.21,14.42 7.59,14.42C8.63,14.42 9.64,14.31 10.48,14.12C10.78,14.05 11.05,13.97 11.33,13.86C11.59,13.76 11.73,13.67 11.82,13.6C11.86,13.57 11.87,13.56 11.87,13.57C11.87,13.56 11.87,13.56 11.87,13.55C11.87,13.54 11.87,13.53 11.87,13.52ZM7.68,1.6C7.65,1.61 7.62,1.62 7.59,1.62C5.89,1.61 4.46,1.88 3.43,2.21C2.92,2.38 2.53,2.56 2.25,2.73C1.99,2.9 1.91,2.97 1.89,3.05L1.89,3.07C1.9,3.08 1.9,3.07 1.91,3.09C1.91,3.1 1.9,3.08 1.91,3.1C1.93,3.12 1.94,3.13 1.95,3.15C1.94,3.13 1.92,3.12 1.9,3.11C1.97,3.16 2,3.2 2,3.19C2,3.19 1.99,3.18 1.99,3.18C2.02,3.2 2.04,3.22 2.05,3.23C2.04,3.23 2.04,3.22 2.03,3.22C2.08,3.25 2.1,3.27 2.11,3.28C2.16,3.3 2.2,3.33 2.22,3.34C2.23,3.34 2.24,3.35 2.24,3.35C2.25,3.36 2.26,3.36 2.3,3.38C2.36,3.41 2.4,3.44 2.44,3.45C2.45,3.45 2.46,3.46 2.48,3.47C2.48,3.47 2.49,3.48 2.53,3.5C2.6,3.52 2.65,3.55 2.7,3.56C2.71,3.56 2.72,3.57 2.72,3.57C2.74,3.58 2.77,3.59 2.82,3.61C2.88,3.63 2.94,3.66 3,3.67C3.01,3.68 3.02,3.68 3.03,3.69C3.05,3.7 3.08,3.71 3.14,3.73C3.21,3.76 3.27,3.77 3.34,3.79C3.41,3.8 3.45,3.82 3.48,3.82C3.55,3.84 3.64,3.86 3.72,3.88C3.79,3.9 3.83,3.92 3.87,3.92C3.95,3.94 4.06,3.96 4.15,3.98C4.16,3.98 4.17,3.98 4.17,3.99C4.22,4 4.25,4.01 4.3,4.02C4.39,4.04 4.5,4.05 4.61,4.07C4.67,4.08 4.72,4.09 4.78,4.1C4.89,4.11 4.99,4.13 5.08,4.14L5.29,4.17C5.39,4.19 5.5,4.2 5.61,4.21C5.69,4.21 5.75,4.22 5.82,4.23C5.93,4.24 6.05,4.25 6.17,4.26C6.24,4.27 6.3,4.28 6.37,4.28C6.49,4.29 6.64,4.3 6.75,4.3C6.84,4.3 6.91,4.31 6.97,4.31C7.38,4.32 7.8,4.32 8.22,4.31C8.27,4.31 8.35,4.3 8.43,4.3C8.57,4.29 8.69,4.29 8.8,4.28C8.89,4.27 8.96,4.27 9.02,4.26C9.14,4.25 9.26,4.24 9.38,4.23C9.43,4.23 9.5,4.22 9.57,4.21C9.68,4.2 9.8,4.18 9.91,4.17C9.98,4.16 10.03,4.15 10.1,4.14C10.21,4.13 10.32,4.12 10.4,4.11C10.47,4.1 10.54,4.09 10.59,4.08C10.68,4.07 10.78,4.05 10.88,4.03C10.92,4.02 10.98,4 11.05,3.99C11.14,3.97 11.22,3.95 11.31,3.93C11.35,3.93 11.4,3.91 11.47,3.89C11.55,3.88 11.62,3.86 11.7,3.84C11.76,3.82 11.8,3.81 11.83,3.8C11.84,3.79 11.84,3.79 11.85,3.79C11.92,3.77 11.99,3.75 12.06,3.73C12.11,3.71 12.14,3.71 12.17,3.69C12.25,3.66 12.32,3.64 12.37,3.62C12.43,3.6 12.46,3.59 12.47,3.58C12.48,3.58 12.49,3.57 12.5,3.57C12.55,3.56 12.6,3.53 12.66,3.51C12.67,3.5 12.67,3.5 12.68,3.5C12.69,3.5 12.7,3.49 12.75,3.46C12.78,3.45 12.83,3.42 12.87,3.4C12.9,3.39 12.92,3.37 12.95,3.35C13,3.31 13.02,3.31 13.04,3.29C13.05,3.28 13.06,3.27 13.1,3.24C13.14,3.21 13.16,3.19 13.17,3.18C13.16,3.19 13.17,3.17 13.22,3.13C13.23,3.11 13.24,3.1 13.26,3.08C13.26,3.08 13.26,3.08 13.26,3.07C13.27,3.05 13.27,3.06 13.28,3.05L13.28,3.02C13.27,2.95 13.18,2.88 12.92,2.71C12.65,2.54 12.26,2.36 11.75,2.19C10.74,1.86 9.34,1.61 7.68,1.6ZM15.19,8.69C15.22,8.91 15.15,9.18 15.01,9.36C14.83,9.55 14.53,9.68 14.16,9.68C13.91,9.68 13.75,9.66 13.5,9.61L12.96,13.64C12.94,13.89 12.82,14.15 12.61,14.35C12.41,14.54 12.1,14.73 11.73,14.87C11.45,14.98 11.1,15.09 10.73,15.17C9.82,15.38 8.7,15.5 7.59,15.5C6.59,15.5 5.28,15.38 4.23,15.11C3.7,14.98 3.21,14.79 2.86,14.57C2.5,14.34 2.25,13.99 2.22,13.62C2.22,13.63 2.22,13.64 2.22,13.65L0.81,3.13C0.8,3.12 0.8,3.11 0.8,3.1C0.8,3.08 0.8,3.07 0.8,3.05C0.8,2.65 1.08,2.24 1.48,1.94C1.87,1.64 2.43,1.37 3.07,1.16C4.34,0.75 6.02,0.5 7.59,0.5C9.16,0.5 10.84,0.75 12.11,1.16C12.75,1.37 13.31,1.64 13.7,1.94C14.1,2.24 14.38,2.65 14.38,3.05C14.38,3.07 14.38,3.08 14.38,3.1C14.38,3.11 14.38,3.12 14.37,3.13L13.81,7.34C14.6,7.81 15.04,8.22 15.17,8.64C15.18,8.66 15.18,8.67 15.19,8.69Z"/>');
var LogoAnthropic = /* @__PURE__ */ createLogoIcon("logo-anthropic", "0 0 16 16", "currentColor", '<path d="M15.5,13.25h-2.3l-4.19,-10.5h2.3zM7.08,2.75l4.19,10.5h-2.34l-0.86,-2.2h-4.38l-0.86,2.2h-2.34l4.18,-10.5zM7.32,9.1l-1.43,-3.69l-1.43,3.69z"/>');
var LogoAsana = /* @__PURE__ */ createLogoIcon("logo-asana", "0 0 16 16", "currentColor", '<path d="M12.24,8.41c-1.8,0 -3.26,1.46 -3.26,3.26c0,1.8 1.46,3.26 3.26,3.26c1.8,0 3.26,-1.46 3.26,-3.26c0,-1.8 -1.46,-3.26 -3.26,-3.26zM3.76,8.41c-1.8,0 -3.26,1.46 -3.26,3.26c0,1.8 1.46,3.26 3.26,3.26c1.8,0 3.26,-1.46 3.26,-3.26c0,-1.8 -1.46,-3.26 -3.26,-3.26zM11.26,4.33c0,1.8 -1.46,3.26 -3.26,3.26c-1.8,0 -3.26,-1.46 -3.26,-3.26c0,-1.8 1.46,-3.26 3.26,-3.26c1.8,0 3.26,1.46 3.26,3.26z"/>');
var LogoAwsBedrock = /* @__PURE__ */ createLogoIcon("logo-aws-bedrock", "0 0 16 16", "currentColor", '<path d="M14.46,7.44C14.52,7.38 14.55,7.33 14.55,7.22C14.55,7.12 14.52,7.07 14.46,7C14.39,6.93 14.34,6.91 14.24,6.91C14.13,6.91 14.08,6.93 14.02,7C13.95,7.07 13.93,7.12 13.93,7.22C13.93,7.33 13.95,7.38 14.02,7.44C14.08,7.51 14.13,7.53 14.24,7.53C14.34,7.53 14.39,7.51 14.46,7.44ZM7.79,13.93L7.79,10.42L4.61,12.34C4.5,12.4 4.37,12.36 4.31,12.26L4.04,11.82C4.01,11.77 4,11.71 4.02,11.65C4.03,11.6 4.06,11.55 4.11,11.52L7.79,9.32L7.79,2.12L5.98,1.52L5.1,2.03L5.1,4.38C5.1,4.5 5,4.6 4.88,4.6L4.36,4.6C4.24,4.6 4.15,4.5 4.15,4.38L4.15,2.59L3.27,3.1L3.27,5.15L4.6,5.91L5.71,5.17L5.71,3.61C5.71,3.49 5.81,3.39 5.92,3.39L6.45,3.39C6.57,3.39 6.66,3.49 6.66,3.61L6.66,5.42C6.65,5.57 6.55,5.73 6.46,5.81L5.1,6.72L5.1,7.49L6.17,8.14C6.22,8.17 6.25,8.22 6.27,8.27C6.28,8.33 6.27,8.38 6.24,8.43L5.97,8.88C5.91,8.98 5.78,9.01 5.68,8.95L4.62,8.32L3.57,8.95C3.46,9.01 3.33,8.98 3.27,8.88L3,8.43C2.97,8.38 2.96,8.33 2.98,8.27C2.99,8.22 3.02,8.17 3.07,8.14L4.15,7.49L4.15,6.73L2.79,5.96L1.44,6.73L1.44,7.2L2.55,6.57C2.65,6.51 2.78,6.55 2.84,6.65L3.11,7.1C3.13,7.14 3.14,7.2 3.13,7.26C3.11,7.31 3.08,7.36 3.03,7.39L1.44,8.29L1.44,9.31L2.78,10.06L4.09,9.18C4.19,9.12 4.33,9.15 4.39,9.24L4.68,9.68C4.71,9.73 4.73,9.79 4.71,9.84C4.7,9.9 4.67,9.95 4.62,9.98L3.27,10.88L3.27,12.95L4.59,13.72L6.44,12.55C6.49,12.52 6.55,12.51 6.6,12.53C6.66,12.54 6.71,12.57 6.74,12.62L7.01,13.06C7.07,13.16 7.04,13.29 6.94,13.35L5.5,14.26L5.96,14.52L7.79,13.93ZM13.41,10.4C13.34,10.33 13.29,10.3 13.19,10.3C13.08,10.3 13.03,10.33 12.97,10.4C12.9,10.46 12.88,10.51 12.88,10.62C12.88,10.72 12.9,10.77 12.97,10.84C13.03,10.9 13.08,10.93 13.19,10.93C13.29,10.93 13.34,10.9 13.41,10.84C13.47,10.77 13.5,10.72 13.5,10.62C13.5,10.51 13.47,10.46 13.41,10.4ZM10.8,13C10.73,12.93 10.68,12.91 10.58,12.91C10.48,12.91 10.43,12.93 10.36,13C10.29,13.07 10.27,13.12 10.27,13.22C10.27,13.32 10.29,13.37 10.36,13.44C10.43,13.51 10.48,13.53 10.58,13.53C10.68,13.53 10.73,13.51 10.8,13.44C10.87,13.37 10.89,13.32 10.89,13.22C10.89,13.12 10.87,13.07 10.8,13ZM11.16,3.02C11.23,3.09 11.28,3.11 11.38,3.11C11.48,3.11 11.53,3.09 11.6,3.02C11.67,2.95 11.69,2.9 11.69,2.8C11.69,2.7 11.67,2.65 11.6,2.58C11.53,2.51 11.48,2.49 11.38,2.49C11.28,2.49 11.23,2.51 11.16,2.58C11.09,2.65 11.07,2.7 11.07,2.8C11.07,2.9 11.09,2.95 11.16,3.02ZM14.25,5.95C14.58,5.96 14.92,6.1 15.13,6.32C15.35,6.53 15.5,6.87 15.5,7.2C15.5,7.53 15.35,7.87 15.13,8.09C14.92,8.31 14.58,8.46 14.25,8.46C13.97,8.46 13.68,8.35 13.48,8.19C13.28,8.03 13.18,7.88 13.1,7.68L8.73,7.68L8.73,8.56L11.9,8.56C12.03,8.57 12.19,8.65 12.28,8.75L12.78,9.42C12.91,9.37 12.99,9.34 13.2,9.34C13.53,9.34 13.87,9.49 14.08,9.71C14.3,9.93 14.45,10.27 14.45,10.6C14.45,10.93 14.3,11.27 14.08,11.48C13.87,11.7 13.53,11.85 13.2,11.85C12.87,11.85 12.52,11.7 12.31,11.48C12.09,11.27 11.94,10.93 11.94,10.6C11.94,10.35 11.99,10.22 12.07,10.05L11.66,9.51L8.72,9.51L8.72,10.38L10.59,10.38C10.71,10.39 10.85,10.45 10.93,10.52C11,10.6 11.06,10.74 11.07,10.86L11.07,12.05C11.26,12.14 11.42,12.23 11.58,12.43C11.74,12.63 11.84,12.92 11.84,13.2C11.84,13.53 11.69,13.87 11.48,14.09C11.26,14.3 10.92,14.46 10.59,14.46C10.26,14.46 9.92,14.3 9.7,14.09C9.49,13.87 9.34,13.53 9.34,13.2C9.34,12.93 9.44,12.64 9.6,12.43C9.76,12.23 9.92,12.14 10.11,12.05L10.11,11.34L8.71,11.34L8.71,14.24C8.71,14.33 8.68,14.45 8.63,14.51C8.58,14.58 8.48,14.65 8.39,14.69L6.05,15.47C6.06,15.46 6.07,15.46 6.08,15.45C6.01,15.48 5.93,15.49 5.91,15.49C5.83,15.49 5.72,15.44 5.67,15.42L2.54,13.59C2.43,13.5 2.33,13.34 2.32,13.18L2.32,10.86L0.73,9.95C0.62,9.87 0.52,9.7 0.5,9.55L0.5,6.43C0.51,6.29 0.62,6.1 0.73,6.02L2.32,5.12L2.32,2.79C2.33,2.65 2.44,2.47 2.55,2.38L5.67,0.56C5.79,0.51 5.96,0.5 6.06,0.53L8.39,1.3C8.48,1.33 8.59,1.4 8.64,1.47C8.69,1.54 8.72,1.66 8.72,1.75L8.72,4.92L10.9,4.92L10.9,3.94C10.7,3.85 10.55,3.76 10.39,3.56C10.23,3.36 10.12,3.07 10.12,2.79C10.12,2.46 10.28,2.12 10.49,1.9C10.71,1.69 11.05,1.54 11.38,1.54C11.71,1.54 12.05,1.69 12.26,1.9C12.48,2.12 12.63,2.46 12.63,2.79C12.63,3.07 12.52,3.36 12.37,3.56C12.21,3.76 12.05,3.85 11.85,3.94L11.85,5.4C11.85,5.51 11.79,5.66 11.72,5.73C11.64,5.81 11.49,5.86 11.38,5.87L8.72,5.87L8.72,6.75L13.09,6.75C13.17,6.55 13.26,6.4 13.46,6.24C13.64,6.09 13.89,6 14.15,5.97C14.18,5.96 14.21,5.95 14.25,5.95Z"/>');
var LogoCerebras = /* @__PURE__ */ createLogoIcon("logo-cerebras", "0 0 16 16", "currentColor", '<path d="M9.77,1.48c-3.6,0 -6.52,2.92 -6.52,6.52c0,3.6 2.92,6.52 6.52,6.52v0.98c-4.14,0 -7.5,-3.36 -7.5,-7.5c0,-4.14 3.36,-7.5 7.5,-7.5v0.98zM13.1,4.06c-1.41,-1.2 -3.35,-1.55 -5.09,-0.92c-1.74,0.63 -3.01,2.14 -3.32,3.96c-0.32,1.82 0.36,3.67 1.79,4.85l-0.63,0.75c-1.25,-1.05 -2.03,-2.54 -2.17,-4.17c-0.14,-1.62 0.37,-3.23 1.41,-4.48c1.05,-1.25 2.54,-2.03 4.17,-2.17c1.62,-0.14 3.23,0.37 4.48,1.41zM11.52,4.65c-1.85,-0.95 -4.12,-0.24 -5.09,1.6c-0.97,1.84 -0.28,4.12 1.55,5.1l-0.46,0.87c-2.29,-1.25 -3.14,-4.11 -1.93,-6.41c1.22,-2.31 4.06,-3.21 6.38,-2.03zM9.77,5.57c-1.34,0 -2.43,1.09 -2.43,2.43c0,1.34 1.09,2.43 2.43,2.43v0.98c-1.88,0 -3.41,-1.53 -3.41,-3.41c0,-1.88 1.53,-3.41 3.41,-3.41zM10.67,7.18c-0.1,-0.11 -0.22,-0.21 -0.36,-0.29c-0.12,-0.07 -0.25,-0.11 -0.38,-0.11c-0.18,0 -0.34,0.03 -0.48,0.1c-0.28,0.12 -0.49,0.35 -0.59,0.64c-0.05,0.14 -0.08,0.29 -0.08,0.44c0,0.15 0.03,0.3 0.08,0.44c0.1,0.28 0.31,0.51 0.59,0.64c0.14,0.07 0.3,0.1 0.48,0.1c0.15,0 0.29,-0.03 0.42,-0.09c0.13,-0.06 0.25,-0.16 0.33,-0.27l0.65,0.71c-0.1,0.1 -0.21,0.18 -0.34,0.25c-0.24,0.13 -0.49,0.22 -0.76,0.27c-0.12,0.02 -0.22,0.03 -0.31,0.03c-0.28,0 -0.56,-0.05 -0.83,-0.15c-0.25,-0.09 -0.48,-0.23 -0.67,-0.42c-0.19,-0.18 -0.35,-0.41 -0.45,-0.65c-0.11,-0.27 -0.17,-0.56 -0.17,-0.85c0,-0.31 0.06,-0.59 0.17,-0.85c0.11,-0.25 0.26,-0.47 0.45,-0.65c0.19,-0.18 0.42,-0.33 0.67,-0.42c0.26,-0.1 0.55,-0.15 0.83,-0.15c0.25,0 0.5,0.05 0.75,0.14c0.25,0.1 0.48,0.25 0.66,0.45z"/>');
var LogoCohere = /* @__PURE__ */ createLogoIcon("logo-cohere", "0 0 16 16", "currentColor", '<path d="M0.5,4.96c0,-2.46 2,-4.46 4.46,-4.46h7.2c1.72,0 3.1,1.4 3.1,3.1c0,1.24 -0.56,2.16 -1.86,2.86c-1.86,1 -4.42,1.96 -5.72,2.5c-1.12,0.46 -1.92,0.48 -2.32,0.48c-2.98,0 -4.86,-2.02 -4.86,-4.48zM6.58,12.5c0,-1.2 0.72,-2.3 1.84,-2.76l2.26,-0.94c2.3,-0.94 4.82,0.74 4.82,3.22c0,1.92 -1.56,3.48 -3.48,3.48h-2.46c-1.64,0 -2.98,-1.34 -2.98,-3zM5.66,12.58v0.34c0,1.42 -1.16,2.58 -2.58,2.58c-1.42,0 -2.58,-1.16 -2.58,-2.56v-0.34c0,-1.42 1.16,-2.58 2.58,-2.58c1.42,0 2.56,1.16 2.58,2.56z"/>');
var LogoDatabricks = /* @__PURE__ */ createLogoIcon("logo-databricks", "0 0 16 16", "currentColor", '<path d="M1.21,6.52L1.55,6.34C1.62,6.3 1.7,6.3 1.76,6.34L8.02,9.89L13.83,6.61L13.83,5.73L8.12,8.92C8.06,8.96 7.98,8.96 7.91,8.92L1.2,5.15C1.13,5.11 1.09,5.04 1.09,4.96L1.09,4.52C1.09,4.45 1.13,4.37 1.2,4.34L7.91,0.53C7.98,0.49 8.06,0.49 8.12,0.53L13.24,3.43C13.31,3.47 13.35,3.54 13.35,3.62L13.35,3.96C13.35,4.03 13.31,4.1 13.25,4.14L12.84,4.39C12.78,4.43 12.69,4.44 12.63,4.4L8.02,1.8L2.77,4.77L8.02,7.74L14.31,4.18C14.37,4.14 14.46,4.14 14.52,4.18L14.83,4.37C14.9,4.41 14.94,4.48 14.94,4.55L14.94,7.15C14.94,7.22 14.89,7.29 14.83,7.33L8.11,11.11C8.05,11.15 7.97,11.15 7.9,11.11L2.23,7.92L2.23,8.77L8.01,12.08L14.3,8.51C14.36,8.48 14.45,8.48 14.51,8.52L14.82,8.7C14.89,8.74 14.93,8.81 14.93,8.88L14.93,11.51C14.93,11.58 14.89,11.66 14.82,11.69L8.1,15.47C8.04,15.51 7.96,15.51 7.9,15.47L1.18,11.69C1.11,11.66 1.07,11.58 1.07,11.51L1.07,11.04C1.07,10.96 1.12,10.89 1.18,10.85L1.52,10.67C1.59,10.63 1.67,10.63 1.73,10.67L7.99,14.23L13.8,10.95L13.8,10.1L8.09,13.3C8.03,13.33 7.95,13.33 7.89,13.3L1.17,9.52C1.1,9.48 1.06,9.41 1.06,9.33L1.1,6.7C1.1,6.63 1.15,6.56 1.21,6.52Z"/>');
var LogoDatadog = /* @__PURE__ */ createLogoIcon("logo-datadog", "0 0 16 16", "currentColor", '<path d="M12.73,11.15l-1.25,-0.82l-1.04,1.74l-1.21,-0.35l-1.07,1.63l0.05,0.51l5.8,-1.07l-0.34,-3.62zM7.33,9.59l0.93,-0.13c0.15,0.07 0.26,0.09 0.44,0.14c0.28,0.07 0.61,0.14 1.09,-0.1c0.11,-0.06 0.35,-0.27 0.44,-0.39l3.81,-0.69l0.39,4.7l-6.53,1.18zM14.4,7.89l-0.38,0.07l-0.72,-7.47l-12.31,1.43l1.52,12.31l1.44,-0.21c-0.12,-0.16 -0.29,-0.36 -0.6,-0.62c-0.43,-0.35 -0.28,-0.95 -0.02,-1.33c0.33,-0.64 2.04,-1.45 1.94,-2.47c-0.04,-0.37 -0.09,-0.86 -0.44,-1.19c-0.01,0.14 0.01,0.27 0.01,0.27c0,0 -0.14,-0.18 -0.21,-0.43c-0.07,-0.09 -0.13,-0.12 -0.2,-0.25c-0.05,0.15 -0.05,0.31 -0.05,0.31c0,0 -0.12,-0.27 -0.14,-0.5c-0.07,0.1 -0.09,0.3 -0.09,0.3c0,0 -0.15,-0.43 -0.12,-0.66c-0.07,-0.2 -0.27,-0.6 -0.21,-1.52c0.38,0.26 1.2,0.2 1.53,-0.27c0.11,-0.16 0.18,-0.59 -0.05,-1.43c-0.15,-0.54 -0.52,-1.35 -0.67,-1.66l-0.02,0.01c0.08,0.25 0.23,0.76 0.29,1.02c0.18,0.76 0.23,1.03 0.15,1.38c-0.07,0.31 -0.25,0.51 -0.69,0.73c-0.44,0.22 -1.03,-0.32 -1.07,-0.35c-0.43,-0.34 -0.77,-0.9 -0.8,-1.18c-0.04,-0.3 0.17,-0.48 0.28,-0.72c-0.15,0.04 -0.32,0.12 -0.32,0.12c0,0 0.2,-0.21 0.45,-0.39c0.1,-0.07 0.16,-0.11 0.27,-0.2c-0.1,0 -0.19,0 -0.29,0c0,0 0.26,-0.14 0.53,-0.25c-0.2,-0.01 -0.39,0 -0.39,0c0,0 0.59,-0.26 1.05,-0.45c0.32,-0.13 0.63,-0.09 0.8,0.16c0.23,0.33 0.47,0.51 0.98,0.62c0.31,-0.14 0.41,-0.21 0.8,-0.32c0.35,-0.38 0.62,-0.43 0.62,-0.43c0,0 -0.14,0.12 -0.17,0.32c0.2,-0.16 0.41,-0.28 0.41,-0.28c0,0 -0.08,0.1 -0.16,0.27l0.02,0.03c0.23,-0.14 0.5,-0.25 0.5,-0.25c0,0 -0.08,0.1 -0.17,0.22c0.17,0 0.52,0.01 0.66,0.02c0.8,0.02 0.97,-0.86 1.28,-0.97c0.39,-0.14 0.56,-0.22 1.22,0.43c0.56,0.56 1.01,1.55 0.79,1.77c-0.18,0.18 -0.55,-0.07 -0.95,-0.57c-0.23,-0.28 -0.38,-0.62 -0.45,-0.98c-0.04,-0.21 -0.15,-0.39 -0.31,-0.53c0,0 0.14,0.32 0.14,0.6c0,0.15 0.02,0.73 0.27,1.05c-0.02,0.05 -0.04,0.23 -0.06,0.27c-0.29,-0.35 -0.9,-0.59 -1,-0.67c0.34,0.28 1.12,0.92 1.42,1.53c0.28,0.58 0.12,1.11 0.26,1.25c0.04,0.04 0.61,0.75 0.72,1.1c0.19,0.62 0.01,1.27 -0.24,1.68l-0.7,0.11c-0.1,-0.03 -0.17,-0.04 -0.26,-0.1c0.05,-0.09 0.15,-0.31 0.15,-0.36l-0.04,-0.07c-0.22,0.31 -0.58,0.61 -0.88,0.78c-0.4,0.22 -0.85,0.19 -1.15,0.1c-0.84,-0.26 -1.64,-0.83 -1.83,-0.98c0,0 -0.01,0.12 0.03,0.15c0.21,0.24 0.7,0.67 1.17,0.98l-1,0.11l0.47,3.69c-0.21,0.03 -0.24,0.04 -0.47,0.08c-0.2,-0.72 -0.59,-1.18 -1.02,-1.46c-0.37,-0.24 -0.89,-0.29 -1.38,-0.2l-0.03,0.04c0.41,-0.04 0.82,0.05 1.16,0.28c0.41,0.26 0.74,0.93 0.86,1.33c0.16,0.51 0.26,1.06 -0.16,1.65c-0.3,0.41 -1.17,0.64 -1.87,0.15c0.19,0.3 0.44,0.55 0.78,0.59c0.51,0.07 0.99,-0.02 1.32,-0.36c0.28,-0.29 0.43,-0.9 0.39,-1.54l0.45,-0.07l0.16,1.15l7.39,-0.89zM9.91,4.78c-0.02,0.05 -0.05,0.08 0,0.23l0,0.01l0.01,0.02l0.02,0.05c0.09,0.18 0.18,0.35 0.35,0.44c0.04,-0.01 0.09,-0.01 0.13,-0.01c0.15,-0.01 0.25,0.02 0.31,0.05c0.01,-0.03 0.01,-0.07 0,-0.14c-0.01,-0.23 0.05,-0.61 -0.39,-0.82c-0.17,-0.08 -0.4,-0.05 -0.47,0.04c0.01,0 0.02,0 0.04,0.01c0.12,0.04 0.04,0.08 0.02,0.13M11.13,6.9c-0.06,-0.03 -0.33,-0.02 -0.51,0c-0.36,0.04 -0.75,0.17 -0.83,0.23c-0.15,0.12 -0.08,0.33 0.03,0.41c0.32,0.24 0.6,0.4 0.9,0.36c0.18,-0.02 0.34,-0.31 0.46,-0.57c0.08,-0.18 0.08,-0.37 -0.04,-0.44M7.96,5.06c0.1,-0.1 -0.5,-0.22 -0.97,0.1c-0.35,0.24 -0.36,0.74 -0.03,1.03c0.03,0.03 0.06,0.05 0.09,0.07c0.28,-0.13 0.57,-0.22 0.87,-0.26c0.07,-0.08 0.15,-0.22 0.13,-0.47c-0.03,-0.34 -0.28,-0.29 -0.09,-0.47"/>');
var LogoDeepinfra = /* @__PURE__ */ createLogoIcon("logo-deepinfra", "0 0 16 16", "currentColor", '<path d="M2.7,5.67C2.27,5.66 1.85,5.48 1.57,5.2C1.29,4.92 1.1,4.5 1.1,4.07C1.1,3.64 1.29,3.21 1.57,2.93C1.85,2.65 2.27,2.46 2.7,2.46C3.13,2.46 3.56,2.65 3.84,2.93C4.12,3.21 4.3,3.64 4.32,4.07C4.31,4.5 4.12,4.92 3.85,5.2C3.57,5.48 3.14,5.66 2.71,5.67L2.7,5.67ZM3.13,3.62C3.01,3.49 2.88,3.43 2.7,3.43C2.52,3.43 2.4,3.49 2.28,3.62C2.15,3.74 2.1,3.87 2.1,4.06C2.1,4.24 2.15,4.37 2.28,4.5C2.4,4.62 2.52,4.69 2.7,4.69C2.88,4.69 3.01,4.62 3.13,4.5C3.25,4.37 3.3,4.24 3.3,4.06C3.3,3.87 3.25,3.74 3.13,3.62ZM2.7,9.6C2.27,9.6 1.85,9.41 1.57,9.13C1.29,8.85 1.1,8.42 1.1,8C1.1,7.57 1.29,7.14 1.57,6.86C1.85,6.58 2.27,6.39 2.7,6.39C3.13,6.39 3.56,6.58 3.84,6.86C4.11,7.14 4.31,7.57 4.31,8C4.31,8.42 4.11,8.85 3.84,9.13C3.56,9.41 3.13,9.6 2.7,9.6ZM2.77,7.35C2.75,7.36 2.73,7.36 2.71,7.36C2.52,7.36 2.4,7.43 2.28,7.56C2.15,7.68 2.1,7.81 2.1,8C2.1,8.18 2.15,8.31 2.28,8.43C2.4,8.56 2.52,8.63 2.71,8.63C2.97,8.65 3.16,8.55 3.27,8.32C3.42,8.11 3.4,7.88 3.28,7.67C3.16,7.47 3,7.35 2.77,7.35ZM2.7,13.54C2.27,13.54 1.85,13.35 1.57,13.07C1.29,12.79 1.1,12.36 1.1,11.93C1.1,11.5 1.29,11.08 1.57,10.8C1.85,10.52 2.27,10.33 2.7,10.33C3.13,10.33 3.56,10.52 3.84,10.8C4.11,11.08 4.31,11.5 4.31,11.93C4.31,12.36 4.11,12.79 3.84,13.07C3.56,13.35 3.13,13.54 2.7,13.54ZM3.13,11.48C3.01,11.36 2.88,11.29 2.7,11.29C2.52,11.29 2.4,11.36 2.28,11.48C2.15,11.61 2.1,11.74 2.1,11.92C2.1,12.11 2.15,12.24 2.28,12.36C2.4,12.49 2.52,12.55 2.7,12.55C2.88,12.55 3.01,12.49 3.13,12.36C3.25,12.24 3.3,12.11 3.3,11.92C3.3,11.74 3.25,11.61 3.13,11.48ZM13.3,5.67C12.87,5.67 12.44,5.48 12.16,5.2C11.89,4.92 11.69,4.5 11.69,4.07C11.69,3.64 11.89,3.21 12.16,2.93C12.44,2.65 12.87,2.46 13.3,2.46C13.73,2.46 14.15,2.65 14.43,2.93C14.71,3.21 14.9,3.64 14.9,4.07C14.9,4.5 14.71,4.92 14.43,5.2C14.15,5.48 13.73,5.67 13.3,5.67ZM13.74,3.61C13.62,3.49 13.49,3.43 13.3,3.43C13.16,3.43 13.06,3.46 12.95,3.53C12.83,3.61 12.76,3.69 12.71,3.82C12.65,3.95 12.64,4.05 12.67,4.19C12.7,4.32 12.75,4.41 12.85,4.51C12.94,4.61 13.04,4.66 13.17,4.68C13.31,4.71 13.41,4.7 13.54,4.65C13.67,4.6 13.75,4.52 13.82,4.41C13.9,4.3 13.93,4.2 13.93,4.06C13.93,3.87 13.87,3.74 13.74,3.61ZM13.3,9.6C12.87,9.6 12.44,9.41 12.16,9.13C11.89,8.85 11.69,8.42 11.69,8C11.69,7.57 11.89,7.14 12.16,6.86C12.44,6.58 12.87,6.39 13.3,6.39C13.73,6.39 14.15,6.58 14.43,6.86C14.71,7.14 14.9,7.57 14.9,8C14.9,8.42 14.71,8.85 14.43,9.13C14.15,9.41 13.73,9.6 13.3,9.6ZM13.74,7.55C13.62,7.42 13.49,7.36 13.3,7.36C13.11,7.36 12.98,7.42 12.85,7.55C12.73,7.67 12.66,7.8 12.67,7.99C12.67,8.18 12.73,8.3 12.86,8.42C12.98,8.54 13.11,8.6 13.3,8.6C13.48,8.6 13.61,8.54 13.74,8.42C13.86,8.3 13.93,8.18 13.93,7.99C13.94,7.8 13.87,7.67 13.74,7.55ZM13.3,13.54C12.87,13.54 12.44,13.35 12.16,13.07C11.89,12.79 11.69,12.36 11.69,11.93C11.69,11.5 11.89,11.08 12.16,10.8C12.44,10.52 12.87,10.33 13.3,10.33C13.73,10.33 14.15,10.52 14.43,10.8C14.71,11.08 14.9,11.5 14.9,11.93C14.9,12.36 14.71,12.79 14.43,13.07C14.15,13.35 13.73,13.54 13.3,13.54ZM13.74,11.48C13.62,11.35 13.49,11.29 13.3,11.29C13.16,11.29 13.06,11.32 12.95,11.4C12.83,11.47 12.76,11.55 12.71,11.69C12.65,11.82 12.64,11.92 12.67,12.05C12.7,12.18 12.75,12.27 12.85,12.37C12.94,12.47 13.04,12.52 13.17,12.55C13.31,12.57 13.41,12.57 13.54,12.51C13.67,12.46 13.75,12.39 13.82,12.28C13.9,12.17 13.93,12.07 13.93,11.92C13.93,11.73 13.87,11.6 13.74,11.48ZM8,7.64C7.57,7.64 7.14,7.44 6.87,7.17C6.59,6.89 6.4,6.46 6.4,6.03C6.4,5.6 6.59,5.18 6.87,4.9C7.14,4.62 7.57,4.43 8,4.43C8.43,4.43 8.86,4.62 9.13,4.9C9.41,5.18 9.6,5.6 9.6,6.03C9.6,6.46 9.41,6.89 9.13,7.17C8.86,7.44 8.43,7.64 8,7.64ZM8.45,5.58C8.32,5.46 8.19,5.4 8,5.4C7.86,5.4 7.76,5.43 7.65,5.51C7.54,5.58 7.46,5.66 7.41,5.79C7.35,5.92 7.35,6.03 7.37,6.16C7.4,6.29 7.45,6.38 7.55,6.48C7.65,6.58 7.74,6.63 7.87,6.66C8.01,6.68 8.12,6.68 8.24,6.62C8.37,6.57 8.45,6.5 8.53,6.39C8.6,6.28 8.63,6.17 8.63,6.03C8.63,5.84 8.57,5.71 8.45,5.58ZM8,3.71C7.57,3.71 7.14,3.52 6.87,3.24C6.59,2.96 6.4,2.53 6.4,2.1C6.4,1.68 6.59,1.25 6.87,0.97C7.14,0.69 7.57,0.5 8,0.5C8.43,0.5 8.86,0.69 9.13,0.97C9.41,1.25 9.6,1.68 9.6,2.1C9.6,2.53 9.41,2.96 9.13,3.24C8.86,3.52 8.43,3.71 8,3.71ZM8.45,1.65C8.32,1.52 8.19,1.46 8,1.46C7.86,1.46 7.76,1.49 7.65,1.57C7.54,1.64 7.46,1.73 7.41,1.86C7.35,1.99 7.35,2.09 7.37,2.22C7.4,2.35 7.45,2.45 7.55,2.55C7.65,2.64 7.74,2.69 7.87,2.72C8.01,2.74 8.12,2.74 8.24,2.68C8.37,2.63 8.45,2.56 8.53,2.45C8.6,2.34 8.63,2.24 8.63,2.09C8.63,1.9 8.57,1.77 8.45,1.65ZM8,11.57C7.57,11.57 7.14,11.38 6.87,11.1C6.59,10.82 6.4,10.4 6.4,9.97C6.4,9.54 6.59,9.11 6.87,8.83C7.14,8.56 7.57,8.36 8,8.36C8.43,8.36 8.86,8.56 9.13,8.83C9.41,9.11 9.6,9.54 9.6,9.97C9.6,10.4 9.41,10.82 9.13,11.1C8.86,11.38 8.43,11.57 8,11.57ZM8.45,9.51C8.32,9.39 8.19,9.33 8,9.33C7.86,9.33 7.76,9.36 7.65,9.43C7.54,9.51 7.46,9.59 7.41,9.72C7.35,9.85 7.35,9.96 7.37,10.09C7.4,10.22 7.45,10.31 7.55,10.41C7.65,10.51 7.74,10.56 7.87,10.58C8.01,10.61 8.11,10.6 8.24,10.55C8.37,10.5 8.45,10.42 8.53,10.31C8.6,10.2 8.63,10.1 8.63,9.96C8.63,9.77 8.57,9.64 8.45,9.51ZM8,15.5C7.57,15.5 7.14,15.31 6.87,15.03C6.59,14.75 6.4,14.32 6.4,13.9C6.4,13.47 6.59,13.04 6.87,12.76C7.14,12.48 7.57,12.29 8,12.29C8.43,12.29 8.86,12.48 9.13,12.76C9.41,13.04 9.6,13.47 9.6,13.9C9.6,14.32 9.41,14.75 9.13,15.03C8.86,15.31 8.43,15.5 8,15.5ZM8.45,13.45C8.32,13.32 8.19,13.26 8,13.26C7.86,13.26 7.76,13.3 7.65,13.37C7.54,13.45 7.46,13.53 7.41,13.66C7.35,13.79 7.35,13.89 7.37,14.02C7.4,14.15 7.45,14.25 7.55,14.35C7.65,14.45 7.74,14.49 7.87,14.52C8.01,14.55 8.12,14.54 8.24,14.49C8.37,14.43 8.45,14.36 8.53,14.25C8.6,14.14 8.63,14.04 8.63,13.9C8.63,13.71 8.57,13.58 8.45,13.45ZM5.78,5.91C5.71,5.91 5.61,5.9 5.54,5.87L4.64,5.51C4.44,5.42 4.26,5.2 4.21,4.98C4.19,4.76 4.29,4.48 4.47,4.35C4.65,4.23 4.92,4.19 5.13,4.27L6.03,4.63C6.17,4.69 6.31,4.8 6.38,4.92C6.44,5.04 6.48,5.23 6.45,5.37C6.42,5.52 6.32,5.67 6.22,5.76C6.11,5.85 5.94,5.91 5.79,5.91L5.78,5.91ZM5.78,9.76C5.71,9.76 5.61,9.75 5.54,9.72L4.63,9.36C4.48,9.29 4.33,9.14 4.27,9C4.21,8.86 4.2,8.64 4.26,8.49C4.33,8.33 4.48,8.18 4.62,8.12C4.76,8.06 4.97,8.06 5.13,8.12L6.03,8.48C6.17,8.54 6.31,8.65 6.38,8.78C6.44,8.9 6.46,9.08 6.44,9.22C6.41,9.37 6.32,9.52 6.21,9.61C6.11,9.7 5.93,9.76 5.78,9.76ZM11.1,7.84C11.03,7.84 10.93,7.82 10.86,7.8L9.96,7.44C9.76,7.35 9.56,7.13 9.52,6.91C9.48,6.69 9.61,6.42 9.78,6.27C9.96,6.15 10.24,6.11 10.45,6.18L11.35,6.54C11.49,6.6 11.63,6.72 11.7,6.84C11.76,6.96 11.79,7.14 11.77,7.28C11.74,7.43 11.64,7.59 11.54,7.68C11.45,7.75 11.31,7.8 11.19,7.82C11.16,7.83 11.13,7.84 11.1,7.84ZM11.1,3.99C11.03,3.99 10.93,3.97 10.86,3.95L9.95,3.58C9.8,3.51 9.65,3.36 9.6,3.22C9.54,3.08 9.54,2.88 9.6,2.72C9.67,2.58 9.8,2.43 9.94,2.37C10.08,2.3 10.29,2.3 10.45,2.34L11.35,2.7C11.49,2.76 11.63,2.88 11.7,3C11.76,3.12 11.78,3.3 11.76,3.45C11.72,3.59 11.64,3.75 11.53,3.84C11.43,3.92 11.25,3.99 11.1,3.99ZM11.1,11.7C11.03,11.7 10.93,11.68 10.86,11.65L9.96,11.3C9.76,11.21 9.56,10.99 9.52,10.77C9.48,10.55 9.6,10.27 9.78,10.13C9.96,10.01 10.24,9.98 10.45,10.05L11.35,10.41C11.49,10.47 11.63,10.59 11.7,10.71C11.76,10.83 11.78,11.01 11.76,11.16C11.72,11.3 11.64,11.46 11.53,11.55C11.43,11.63 11.25,11.7 11.1,11.7ZM4.9,11.84C4.75,11.84 4.58,11.77 4.47,11.68C4.37,11.6 4.27,11.44 4.24,11.29C4.22,11.15 4.25,10.97 4.31,10.85C4.38,10.73 4.51,10.61 4.64,10.55L5.55,10.19C5.71,10.13 5.92,10.13 6.06,10.19C6.2,10.25 6.35,10.4 6.42,10.56C6.48,10.72 6.48,10.93 6.41,11.07C6.35,11.21 6.2,11.36 6.05,11.43L5.13,11.79C5.06,11.82 4.98,11.84 4.9,11.84ZM4.24,7.46C4.22,7.32 4.25,7.13 4.31,7.01C4.38,6.89 4.52,6.78 4.65,6.72L5.57,6.35C5.73,6.31 5.93,6.31 6.07,6.38C6.2,6.44 6.34,6.59 6.41,6.74C6.46,6.9 6.47,7.1 6.41,7.24C6.35,7.38 6.2,7.53 6.05,7.6L5.13,7.96C5.06,7.99 4.98,8 4.9,8C4.75,8 4.58,7.94 4.47,7.85C4.37,7.76 4.27,7.61 4.24,7.46ZM4.9,3.98C4.75,3.98 4.58,3.91 4.47,3.83C4.37,3.74 4.27,3.58 4.24,3.44C4.22,3.29 4.25,3.11 4.31,2.99C4.38,2.87 4.52,2.75 4.65,2.69L5.57,2.33C5.73,2.28 5.93,2.29 6.07,2.35C6.2,2.41 6.34,2.56 6.41,2.72C6.46,2.87 6.47,3.07 6.41,3.21C6.35,3.35 6.2,3.5 6.05,3.58L5.13,3.94C5.06,3.96 4.98,3.98 4.9,3.98ZM5.78,13.9C5.71,13.89 5.61,13.88 5.54,13.85L4.63,13.49C4.48,13.42 4.34,13.27 4.28,13.13C4.22,12.99 4.23,12.78 4.28,12.63C4.35,12.48 4.49,12.33 4.62,12.27C4.76,12.21 4.97,12.2 5.13,12.25L6.03,12.61C6.17,12.67 6.31,12.79 6.38,12.91C6.44,13.03 6.48,13.21 6.45,13.35C6.42,13.5 6.32,13.66 6.22,13.74C6.11,13.83 5.94,13.89 5.79,13.9L5.78,13.9ZM10.2,5.91C10.05,5.91 9.87,5.85 9.77,5.76C9.66,5.67 9.57,5.51 9.54,5.37C9.51,5.23 9.55,5.04 9.61,4.92C9.68,4.8 9.82,4.69 9.95,4.63L10.86,4.27C11.02,4.22 11.23,4.22 11.37,4.28C11.51,4.34 11.65,4.49 11.72,4.64C11.77,4.8 11.77,5.01 11.71,5.15C11.65,5.29 11.5,5.44 11.35,5.51L10.44,5.87C10.37,5.9 10.27,5.91 10.2,5.91ZM10.2,9.76C10.05,9.76 9.88,9.7 9.77,9.61C9.67,9.52 9.57,9.37 9.54,9.22C9.51,9.08 9.55,8.89 9.61,8.77C9.68,8.65 9.82,8.54 9.95,8.48L10.85,8.12C11.02,8.06 11.23,8.06 11.37,8.12C11.51,8.18 11.66,8.33 11.73,8.49C11.79,8.64 11.78,8.86 11.72,9C11.66,9.14 11.51,9.29 11.36,9.36L10.45,9.72C10.38,9.75 10.28,9.76 10.21,9.76L10.2,9.76ZM9.77,13.74C9.67,13.66 9.57,13.5 9.54,13.35C9.51,13.21 9.55,13.03 9.61,12.91C9.68,12.79 9.82,12.67 9.95,12.61L10.85,12.25C11.06,12.18 11.34,12.21 11.53,12.33C11.7,12.48 11.83,12.76 11.79,12.98C11.75,13.2 11.55,13.41 11.36,13.5L10.44,13.87C10.37,13.89 10.29,13.9 10.21,13.91C10.18,13.91 10.15,13.9 10.12,13.89C10,13.87 9.86,13.82 9.77,13.74Z"/>');
var LogoDeepseek = /* @__PURE__ */ createLogoIcon("logo-deepseek", "0 0 16 16", "currentColor", '<path d="M15.34,3.41c-0.16,-0.08 -0.23,0.07 -0.32,0.15c-0.03,0.02 -0.06,0.06 -0.09,0.08c-0.23,0.25 -0.5,0.41 -0.86,0.39c-0.52,-0.03 -0.96,0.13 -1.35,0.53c-0.08,-0.49 -0.36,-0.78 -0.78,-0.97c-0.22,-0.1 -0.44,-0.19 -0.6,-0.41c-0.11,-0.15 -0.14,-0.32 -0.19,-0.48c-0.03,-0.1 -0.07,-0.2 -0.18,-0.22c-0.12,-0.02 -0.17,0.08 -0.22,0.17c-0.2,0.36 -0.27,0.75 -0.26,1.15c0.02,0.9 0.4,1.61 1.15,2.12c0.09,0.06 0.11,0.12 0.08,0.2c-0.05,0.17 -0.11,0.34 -0.17,0.52c-0.03,0.11 -0.09,0.14 -0.21,0.09c-0.41,-0.17 -0.77,-0.42 -1.08,-0.74c-0.54,-0.52 -1.02,-1.09 -1.62,-1.54c-0.14,-0.1 -0.28,-0.2 -0.43,-0.29c-0.62,-0.6 0.08,-1.09 0.24,-1.15c0.17,-0.06 0.06,-0.27 -0.49,-0.27c-0.54,0 -1.04,0.18 -1.68,0.43c-0.09,0.04 -0.19,0.06 -0.29,0.09c-0.59,-0.11 -1.2,-0.13 -1.8,-0.06c-1.18,0.13 -2.12,0.69 -2.81,1.64c-0.83,1.14 -1.03,2.44 -0.79,3.79c0.25,1.43 0.98,2.61 2.1,3.53c1.16,0.96 2.5,1.43 4.02,1.34c0.93,-0.05 1.96,-0.18 3.12,-1.16c0.29,0.15 0.6,0.2 1.11,0.25c0.39,0.04 0.77,-0.02 1.07,-0.08c0.46,-0.1 0.43,-0.52 0.26,-0.6c-1.35,-0.63 -1.05,-0.37 -1.32,-0.58c0.68,-0.81 1.72,-1.65 2.12,-4.38c0.03,-0.22 0,-0.35 0,-0.53c0,-0.11 0.02,-0.15 0.14,-0.16c0.34,-0.04 0.67,-0.14 0.97,-0.3c0.87,-0.48 1.22,-1.26 1.31,-2.2c0.01,-0.14 0,-0.29 -0.15,-0.37zM7.74,11.86c-1.31,-1.03 -1.94,-1.36 -2.2,-1.35c-0.24,0.01 -0.2,0.29 -0.15,0.48c0.06,0.18 0.13,0.3 0.23,0.46c0.07,0.1 0.12,0.26 -0.07,0.38c-0.42,0.26 -1.15,-0.09 -1.19,-0.1c-0.85,-0.5 -1.56,-1.16 -2.06,-2.07c-0.48,-0.87 -0.76,-1.8 -0.81,-2.8c-0.01,-0.24 0.06,-0.33 0.3,-0.37c0.32,-0.06 0.64,-0.07 0.96,-0.02c1.33,0.19 2.47,0.79 3.42,1.73c0.54,0.54 0.95,1.18 1.38,1.81c0.45,0.67 0.93,1.3 1.55,1.82c0.22,0.18 0.39,0.32 0.56,0.42c-0.5,0.06 -1.34,0.07 -1.91,-0.38zM8.36,7.83c0,-0.06 0.03,-0.12 0.08,-0.16c0.05,-0.04 0.12,-0.04 0.18,-0.02c0.08,0.03 0.13,0.1 0.12,0.18c0,0.05 -0.02,0.1 -0.06,0.14c-0.04,0.04 -0.09,0.06 -0.14,0.06c-0.05,0 -0.1,-0.02 -0.14,-0.06c-0.04,-0.04 -0.06,-0.09 -0.05,-0.14zM10.31,8.83c-0.12,0.05 -0.25,0.09 -0.37,0.1c-0.18,0.01 -0.36,-0.05 -0.5,-0.16c-0.17,-0.14 -0.29,-0.22 -0.34,-0.47c-0.02,-0.12 -0.01,-0.25 0.01,-0.37c0.04,-0.2 0,-0.34 -0.15,-0.45c-0.12,-0.1 -0.27,-0.12 -0.43,-0.12c-0.06,0 -0.11,-0.02 -0.16,-0.05c-0.04,-0.02 -0.07,-0.05 -0.09,-0.1c-0.01,-0.04 -0.01,-0.09 0.01,-0.13c0.02,-0.03 0.1,-0.12 0.12,-0.13c0.22,-0.13 0.48,-0.08 0.72,0.01c0.22,0.09 0.39,0.25 0.63,0.49c0.24,0.28 0.29,0.36 0.43,0.57c0.11,0.17 0.21,0.34 0.28,0.53c0.04,0.12 -0.01,0.22 -0.16,0.28z"/>');
var LogoFireworks = /* @__PURE__ */ createLogoIcon("logo-fireworks", "0 0 16 16", "currentColor", '<path d="M7.99,9.51c-0.42,0 -0.79,-0.25 -0.95,-0.63l-1.92,-4.59h1.12l1.75,4.2l1.75,-4.2h1.12l-1.93,4.59c-0.16,0.38 -0.53,0.63 -0.95,0.63zM10.5,11.7c-0.41,0 -0.79,-0.25 -0.95,-0.62c-0.16,-0.38 -0.08,-0.82 0.21,-1.12l3.5,-3.54l0.44,1.03l-3.2,3.24l4.56,-0.03l0.44,1.03l-5,0.01l0,0zM0.5,11.69l0.44,-1.03l4.56,0.03l-3.2,-3.24l0.44,-1.03l3.5,3.54c0.29,0.3 0.38,0.73 0.21,1.12c-0.16,0.38 -0.53,0.62 -0.95,0.62l-5,-0.01z"/>');
var LogoGemini = /* @__PURE__ */ createLogoIcon("logo-gemini", "0 0 16 16", "currentColor", '<path d="M8,15.5c0,-1.04 -0.2,-2.01 -0.6,-2.93c-0.39,-0.91 -0.92,-1.71 -1.59,-2.38c-0.67,-0.67 -1.47,-1.21 -2.38,-1.59c-0.91,-0.4 -1.89,-0.6 -2.92,-0.6c1.04,0 2.01,-0.19 2.93,-0.58c0.91,-0.4 1.71,-0.94 2.38,-1.61c0.67,-0.67 1.21,-1.47 1.59,-2.38c0.4,-0.91 0.6,-1.89 0.6,-2.92c0,1.04 0.19,2.01 0.58,2.93c0.4,0.91 0.94,1.71 1.61,2.38c0.68,0.67 1.47,1.21 2.38,1.61c0.91,0.39 1.89,0.58 2.93,0.58c-1.04,0 -2.01,0.2 -2.93,0.6c-0.91,0.39 -1.71,0.92 -2.38,1.59c-0.67,0.68 -1.21,1.47 -1.61,2.38c-0.39,0.91 -0.58,1.89 -0.58,2.93z"/>');
var LogoGoogleCloudStorage = /* @__PURE__ */ createLogoIcon("logo-google-cloud-storage", "0 0 16 16", "currentColor", '<path d="M15.5,2v5.25h-1.5v-5.25zM0.5,7.25h1.5v-5.25h-1.5zM2.38,2h11.25v5.25h-11.25zM10.25,4.63c0,0.62 0.5,1.12 1.13,1.12c0.62,0 1.12,-0.5 1.13,-1.12c0,-0.62 -0.5,-1.12 -1.12,-1.12c-0.62,0 -1.13,0.5 -1.12,1.13zM3.5,5h4.5v-0.75h-4.5zM14,14h1.5v-5.25h-1.5zM0.5,14h1.5v-5.25h-1.5zM2.38,8.75h11.25v5.25h-11.25zM10.25,11.38c0,0.62 0.5,1.12 1.13,1.13c0.62,0 1.12,-0.5 1.13,-1.12c0,-0.62 -0.5,-1.13 -1.12,-1.13c-0.62,0 -1.13,0.5 -1.12,1.13zM3.5,11.75h4.5v-0.75h-4.5z"/>');
var LogoGrafana = /* @__PURE__ */ createLogoIcon("logo-grafana", "0 0 16 16", "currentColor", '<path d="M14.89,7.12c-0.06,-0.66 -0.24,-1.3 -0.54,-1.9c-0.28,-0.57 -0.66,-1.09 -1.12,-1.53c0.21,-0.84 -0.26,-1.57 -0.26,-1.57c-0.81,-0.05 -1.32,0.25 -1.51,0.39c-0.03,-0.01 -0.06,-0.03 -0.1,-0.04c-0.14,-0.06 -0.28,-0.11 -0.42,-0.15c-0.14,-0.05 -0.29,-0.09 -0.44,-0.12c-0.18,-0.04 -0.36,-0.08 -0.55,-0.1c-0.35,-1.13 -1.36,-1.6 -1.36,-1.6c-1.13,0.72 -1.34,1.72 -1.34,1.72l-0.01,0.06c-0.06,0.02 -0.12,0.04 -0.19,0.05c-0.09,0.03 -0.17,0.06 -0.26,0.09c-0.09,0.03 -0.17,0.07 -0.26,0.1c-0.34,0.15 -0.67,0.33 -0.97,0.54l-0.04,-0.02c-1.56,-0.6 -2.95,0.12 -2.95,0.12c-0.13,1.66 0.62,2.71 0.77,2.9c-0.19,0.53 -0.32,1.09 -0.38,1.65c-1.44,0.71 -1.87,2.17 -1.87,2.17c1.2,1.38 2.61,1.47 2.61,1.47c0,0 0,0 0,0c0.18,0.32 0.38,0.62 0.62,0.9c0.1,0.12 0.2,0.23 0.31,0.34c-0.44,1.26 0.06,2.3 0.06,2.3c1.34,0.05 2.22,-0.59 2.41,-0.73c0.64,0.21 1.31,0.32 1.98,0.31h0.05l0.03,0l0.07,0l0.06,0l0,0c0.63,0.9 1.74,1.03 1.74,1.03c0.79,-0.83 0.84,-1.66 0.84,-1.84v-0.04c0,-0.01 0,-0.02 0,-0.04c0.17,-0.12 0.32,-0.24 0.47,-0.38c0.34,-0.31 0.64,-0.67 0.88,-1.06c0.89,0.05 1.52,-0.55 1.52,-0.55c-0.15,-0.93 -0.68,-1.39 -0.79,-1.47l-0.01,-0.01l-0.01,-0.01c-0.01,0 -0.01,-0.01 -0.02,-0.01c0,-0.06 0.01,-0.11 0.01,-0.17c0.01,-0.1 0.01,-0.2 0.01,-0.3v-0.16l0,-0.06l0,-0.08c0,-0.03 0,-0.05 -0.01,-0.08c0,-0.03 0,-0.05 -0.01,-0.08l-0.01,-0.08l-0.01,-0.08c-0.14,-0.9 -0.59,-1.73 -1.27,-2.33c-0.56,-0.5 -1.27,-0.82 -2.01,-0.91c-0.18,-0.02 -0.35,-0.03 -0.53,-0.03l-0.07,0h-0.04l-0.03,0l-0.06,0c-0.81,0.06 -1.56,0.44 -2.08,1.06c-0.21,0.25 -0.37,0.52 -0.48,0.81c-0.14,0.36 -0.21,0.75 -0.2,1.14l0,0.06c0,0.03 0,0.07 0.01,0.1c0.04,0.41 0.19,0.81 0.44,1.14c0.28,0.38 0.68,0.66 1.14,0.8c0.21,0.06 0.41,0.09 0.61,0.09c0.02,0 0.05,0 0.07,0l0.04,0c0.01,0 0.03,0 0.04,0c0.02,0 0.04,0 0.06,-0.01c0,0 0.01,0 0.02,0l0.02,0l0.04,0c0.02,0 0.05,-0.01 0.07,-0.01c0.02,-0.01 0.04,-0.01 0.07,-0.02c0.21,-0.05 0.4,-0.14 0.57,-0.26c0.02,-0.01 0.04,-0.03 0.05,-0.04c0.03,-0.03 0.05,-0.06 0.06,-0.1c0,-0.04 -0.01,-0.08 -0.03,-0.11c-0.05,-0.06 -0.13,-0.07 -0.19,-0.04l-0.05,0.03c-0.06,0.03 -0.12,0.05 -0.18,0.07c-0.1,0.03 -0.2,0.05 -0.3,0.06c-0.02,0 -0.03,0 -0.05,0l-0.05,0c-0.02,0 -0.03,0 -0.05,0l-0.06,0h-0.01l-0.01,0c-0.01,0 -0.02,0 -0.03,0c-0.02,0 -0.04,0 -0.06,-0.01c-0.16,-0.02 -0.31,-0.07 -0.45,-0.13c-0.15,-0.07 -0.29,-0.16 -0.42,-0.27c-0.27,-0.24 -0.45,-0.57 -0.5,-0.92c-0.01,-0.09 -0.02,-0.18 -0.02,-0.28l0,-0.08v-0.01l0,-0.02c0,-0.01 0,-0.03 0,-0.04c0.06,-0.58 0.37,-1.1 0.84,-1.43c0.18,-0.12 0.38,-0.21 0.59,-0.27c0.16,-0.04 0.32,-0.06 0.48,-0.06h0.04l0.04,0l0.03,0h0.02l0.04,0c0.36,0.03 0.71,0.13 1.02,0.31c0.43,0.24 0.78,0.6 1,1.04c0.14,0.28 0.22,0.58 0.25,0.88l0,0.05l0,0.05c0,0.02 0,0.03 0,0.05c0,0.02 0,0.03 0,0.04v0.04l0,0.05l0,0.11c-0.01,0.13 -0.03,0.27 -0.05,0.4c-0.04,0.2 -0.09,0.39 -0.17,0.58c-0.1,0.25 -0.23,0.49 -0.39,0.71c-0.48,0.67 -1.21,1.12 -2.02,1.26c-0.13,0.02 -0.27,0.04 -0.41,0.04l-0.02,0h-0.18c-0.36,-0.01 -0.72,-0.06 -1.07,-0.17c-0.84,-0.24 -1.58,-0.74 -2.12,-1.42c-0.18,-0.22 -0.34,-0.46 -0.47,-0.72c-0.26,-0.5 -0.41,-1.06 -0.45,-1.62l0,-0.05l0,-0.01v-0.04l0,-0.05v-0.06l0,-0.07v-0.04l0,-0.1c0,-0.14 0.02,-0.28 0.03,-0.42c0.04,-0.29 0.09,-0.57 0.17,-0.85c0.08,-0.28 0.18,-0.54 0.3,-0.8c0.22,-0.49 0.53,-0.93 0.91,-1.31c0.18,-0.18 0.38,-0.34 0.6,-0.48c0.11,-0.07 0.21,-0.13 0.33,-0.19c0.06,-0.03 0.11,-0.06 0.17,-0.08c0.03,-0.01 0.06,-0.03 0.09,-0.04c0.15,-0.06 0.29,-0.12 0.45,-0.17l0.09,-0.03c0.03,-0.01 0.06,-0.02 0.09,-0.03c0.06,-0.02 0.12,-0.03 0.18,-0.05c0.03,-0.01 0.06,-0.01 0.09,-0.02l0.09,-0.02l0.09,-0.02l0.05,-0.01l0.05,-0.01l0.1,-0.01c0.04,-0.01 0.07,-0.01 0.11,-0.01l0.11,-0.01c0.02,0 0.05,0 0.07,-0.01l0.05,-0.01l0.02,0l0.03,0c0.04,0 0.07,0 0.11,-0.01l0.05,0h0.01l0.02,0l0.09,0c0.36,-0.01 0.72,0.01 1.07,0.08c0.44,0.08 0.87,0.23 1.28,0.42c0.37,0.18 0.73,0.41 1.05,0.68l0.06,0.05l0.06,0.05c0.04,0.03 0.07,0.07 0.11,0.1c0.04,0.03 0.07,0.07 0.1,0.1c0.03,0.03 0.07,0.07 0.1,0.1c0.35,0.37 0.65,0.78 0.88,1.24c0.01,0.02 0.02,0.03 0.02,0.05l0.03,0.05l0.05,0.1c0.01,0.03 0.03,0.06 0.04,0.1l0.04,0.09c0.12,0.27 0.21,0.55 0.28,0.84c0.01,0.06 0.07,0.09 0.13,0.09c0.06,0 0.11,-0.05 0.11,-0.11c0.01,-0.15 0,-0.33 -0.02,-0.54z"/>');
var LogoGroq = /* @__PURE__ */ createLogoIcon("logo-groq", "0 0 16 16", "currentColor", '<path d="M0.5,0.5h15v15h-15zM8.89,2.38l-4.44,6.44l3.44,0.31l-0.79,4.49l4.44,-6.44l-3.44,-0.31z"/>');
var LogoMeta = /* @__PURE__ */ createLogoIcon("logo-meta", "0 0 16 16", "currentColor", '<path d="M4.82,3.02c-1.23,0 -2.3,0.8 -3.04,1.95c-0.84,1.29 -1.28,2.96 -1.28,4.57c0,0.44 0.04,0.86 0.13,1.23c0.04,0.18 0.1,0.36 0.17,0.54c0.06,0.16 0.14,0.32 0.23,0.48c0.44,0.72 1.14,1.2 2.25,1.2c0.94,0 1.65,-0.42 2.48,-1.53c0.48,-0.63 0.72,-1.02 1.66,-2.7l0.47,-0.84l0.12,-0.2c0.04,0.06 0.08,0.12 0.11,0.19l1.35,2.25c0.45,0.76 1.04,1.6 1.54,2.07c0.65,0.62 1.25,0.76 1.91,0.76c0.67,0 1.17,-0.22 1.53,-0.53c0.2,-0.17 0.37,-0.38 0.51,-0.61c0.34,-0.59 0.54,-1.33 0.54,-2.34c0,-1.7 -0.43,-3.35 -1.3,-4.66c-0.8,-1.2 -1.85,-1.83 -2.95,-1.83c-0.65,0 -1.31,0.29 -1.91,0.82c-0.41,0.36 -0.79,0.81 -1.14,1.28c-0.43,-0.55 -0.83,-0.97 -1.22,-1.29c-0.74,-0.6 -1.45,-0.81 -2.16,-0.81zM11.17,4.3c0.72,0 1.37,0.47 1.87,1.25c0.71,1.09 1.03,2.62 1.03,4c0,0.97 -0.23,1.81 -1.15,1.81c-0.36,0 -0.64,-0.14 -1.04,-0.63c-0.31,-0.38 -0.84,-1.17 -1.77,-2.72l-0.39,-0.64c-0.25,-0.42 -0.51,-0.83 -0.78,-1.24c0.04,-0.07 0.09,-0.14 0.13,-0.2c0.7,-1.04 1.32,-1.63 2.1,-1.63zM4.8,4.65c0.79,0 1.29,0.49 1.67,0.9c0.19,0.2 0.46,0.54 0.77,0.99l-0.64,0.98c-0.47,0.73 -1.18,1.89 -1.77,2.71c-0.74,1.03 -1.13,1.14 -1.55,1.14c-0.33,0 -0.65,-0.15 -0.86,-0.5c-0.16,-0.27 -0.29,-0.71 -0.29,-1.28c0,-1.39 0.39,-2.83 1.04,-3.81c0.28,-0.43 0.6,-0.77 0.96,-0.96c0.21,-0.12 0.44,-0.18 0.68,-0.18z"/>');
var LogoMicrosoft = /* @__PURE__ */ createLogoIcon("logo-microsoft", "0 0 16 16", "currentColor", '<path d="M0.5,0.5h7.11v7.11h-7.11zM8.39,0.5h7.11v7.11h-7.11zM0.5,8.39h7.11v7.11h-7.11zM8.39,8.39h7.11v7.11h-7.11z"/>');
var LogoMistral = /* @__PURE__ */ createLogoIcon("logo-mistral", "0 0 16 16", "currentColor", '<path d="M4.79,4.8h-2.14v-2.14h2.14zM13.36,4.8h-2.14v-2.14h2.14zM2.64,4.8h4.29l0,2.14l2.14,0v-2.14h4.29v2.14h0v2.14h-10.71zM2.64,9.07h2.14l0,2.14h2.14v2.14h-6.43v-2.14h2.14zM6.93,11.21v-2.14h2.14v2.14h2.14l0,-2.14h2.14l0,2.14h2.14v2.14h-6.43v-2.14z"/>');
var LogoMoonshot = /* @__PURE__ */ createLogoIcon("logo-moonshot", "0 0 16 16", "currentColor", '<path d="M1.16,11.07l5.96,1.59c-0.01,0.42 0,0.85 0.04,1.27l3.72,1c-1.1,0.46 -2.3,0.64 -3.49,0.54l-0.11,-0.01l-0.03,0l-0.05,-0.01l-0.06,-0.01c-0.03,0 -0.07,-0.01 -0.1,-0.01l-0.07,-0.01l-0.07,-0.01c-0.07,-0.01 -0.13,-0.02 -0.2,-0.03l-0.03,0l-0.05,-0.01l-0.07,-0.01l-0.04,-0.01l-0.06,-0.01l-0.05,-0.01l-0.06,-0.01l-0.06,-0.01l-0.06,-0.01l-0.04,-0.01l-0.05,-0.01l-0.06,-0.01l-0.06,-0.02l-0.05,-0.01l-0.07,-0.02l-0.04,-0.01l-0.05,-0.02l-0.06,-0.02l-0.07,-0.02l-0.04,-0.01l-0.05,-0.02l-0.06,-0.02l-0.04,-0.01c-0.01,0 -0.02,-0.01 -0.03,-0.01l-0.04,-0.02l-0.06,-0.02l-0.04,-0.01l-0.05,-0.02l-0.05,-0.02l-0.05,-0.02l-0.05,-0.02l-0.06,-0.02l-0.04,-0.02l-0.04,-0.02c-0.01,0 -0.02,-0.01 -0.03,-0.01l-0.04,-0.02l-0.06,-0.03l-0.03,-0.01l-0.06,-0.03l-0.04,-0.02l-0.05,-0.02l-0.05,-0.03l-0.06,-0.03l-0.03,-0.02l-0.06,-0.03l-0.04,-0.02l-0.04,-0.02c-0.01,-0.01 -0.02,-0.01 -0.03,-0.02l-0.06,-0.03l-0.04,-0.02l-0.03,-0.02l-0.04,-0.03l-0.05,-0.03l-0.06,-0.03l-0.03,-0.02l-0.05,-0.03l-0.04,-0.02l-0.05,-0.03l-0.04,-0.03l-0.03,-0.02c-0.01,-0.01 -0.02,-0.01 -0.03,-0.02l-0.03,-0.02l-0.03,-0.02c-0.01,-0.01 -0.02,-0.01 -0.02,-0.02l-0.04,-0.02l-0.05,-0.03l-0.04,-0.03l-0.05,-0.03l-0.03,-0.03l-0.05,-0.04l-0.05,-0.04l-0.05,-0.04l-0.03,-0.02l-0.04,-0.03l-0.05,-0.04l-0.06,-0.05l-0.03,-0.02l-0.03,-0.02c-0.01,-0.01 -0.02,-0.02 -0.03,-0.02l-0.03,-0.02l-0.04,-0.03l-0.04,-0.04l-0.04,-0.04l-0.04,-0.04l-0.04,-0.04l-0.03,-0.03l-0.05,-0.05c-0.02,-0.02 -0.04,-0.04 -0.06,-0.06l-0.02,-0.02l-0.03,-0.03l-0.04,-0.04l-0.03,-0.03l-0.03,-0.03c-0.04,-0.04 -0.07,-0.07 -0.1,-0.11l-0.05,-0.05l-0.04,-0.04l-0.04,-0.05l-0.03,-0.03l-0.03,-0.04l-0.04,-0.04l-0.03,-0.03c-0.01,-0.01 -0.01,-0.01 -0.02,-0.02l-0.03,-0.03l-0.04,-0.05l-0.03,-0.03l-0.03,-0.04l-0.01,-0.02c-0.36,-0.46 -0.66,-0.97 -0.9,-1.5zM0.52,7.45l7.09,1.9c-0.12,0.41 -0.22,0.83 -0.29,1.26l6.76,1.81c-0.34,0.46 -0.72,0.88 -1.15,1.25l-12.02,-3.22l-0.01,-0.03l-0.02,-0.06c-0.01,-0.03 -0.02,-0.06 -0.03,-0.1l0,-0.01c-0.05,-0.15 -0.09,-0.31 -0.13,-0.46l-0.02,-0.08l-0.01,-0.05l-0.01,-0.06l-0.01,-0.05l-0.01,-0.06l-0.01,-0.05l-0.01,-0.06c-0.02,-0.09 -0.03,-0.18 -0.04,-0.27l-0.01,-0.07l-0.01,-0.05l-0.01,-0.06c0,-0.03 -0.01,-0.07 -0.01,-0.1l0,-0.03c-0.05,-0.45 -0.05,-0.89 -0.02,-1.34zM1.52,4.23l7.47,2c-0.23,0.38 -0.44,0.77 -0.63,1.17l7.06,1.89c-0.09,0.51 -0.23,1.01 -0.42,1.48l-7.22,-1.93l-7.2,-1.92l0.01,-0.06l0,-0.03l0.01,-0.04l0.01,-0.05l0.01,-0.06c0.02,-0.09 0.03,-0.18 0.05,-0.28l0.02,-0.08l0.01,-0.05l0.01,-0.06c0.01,-0.06 0.03,-0.11 0.04,-0.17l0.02,-0.06l0.01,-0.05l0.02,-0.06l0.02,-0.05l0.02,-0.06l0.02,-0.05l0.02,-0.06c0.16,-0.49 0.37,-0.95 0.63,-1.39zM4.29,1.48l7.05,1.89c-0.37,0.34 -0.72,0.7 -1.05,1.08l4.89,1.31c0.17,0.53 0.28,1.09 0.32,1.67l-13.68,-3.66l0.03,-0.04l0.02,-0.02l0.02,-0.03l0.03,-0.04l0.03,-0.05l0.03,-0.04l0.04,-0.05l0.03,-0.04l0.04,-0.05l0.03,-0.04l0.04,-0.05l0.03,-0.04l0.04,-0.05l0.03,-0.04l0.04,-0.05l0.03,-0.04l0.04,-0.05l0.03,-0.04l0.04,-0.05l0.03,-0.04l0.05,-0.05l0.04,-0.04l0.04,-0.04l0.1,-0.11l0.06,-0.06l0.04,-0.03l0.05,-0.04c0.43,-0.4 0.91,-0.76 1.42,-1.05zM8.01,0.5h0.06l0.05,0l0.04,0l0.03,0l0.04,0l0.03,0l0.05,0l0.03,0l0.04,0l0.03,0l0.05,0l0.07,0l0.09,0.01l0.05,0l0.03,0l0.05,0l0.05,0l0.03,0l0.06,0.01l0.03,0l0.07,0.01l0.05,0.01l0.03,0l0.04,0.01l0.13,0.02l0.04,0.01l0.04,0.01l0.09,0.02l0.06,0.01l0.07,0.01l0.03,0.01l0.05,0.01l0.03,0.01l0.04,0.01l0.03,0.01l0.04,0.01l0.03,0.01l0.04,0.01l0.06,0.01l0.07,0.02l0.07,0.02l0.07,0.02l0.03,0.01l0.04,0.01l0.05,0.01l0.05,0.01l0.03,0.01l0.03,0.01l0.05,0.02l0.06,0.02l0.06,0.02l0.03,0.01l0.04,0.01l0.06,0.02l0.07,0.03l0.07,0.03l0.06,0.02l0.03,0.01l0.04,0.01l0.03,0.01l0.04,0.02l0.02,0.01l0.04,0.02l0.07,0.03l0.06,0.03l0.05,0.02l0.05,0.02l0.04,0.02l0.06,0.03l0.06,0.03l0.06,0.03l0.03,0.02l0.03,0.02l0.03,0.01l0.04,0.02l0.03,0.01l0.03,0.02l0.05,0.03l0.07,0.04l0.05,0.03l0.04,0.02l0.03,0.02l0.06,0.04l0.05,0.03l0.06,0.04l0.02,0.01l0.04,0.03l0.05,0.03l0.02,0.02l0.04,0.03l0.04,0.03l0.01,0.01c0.03,0.02 0.07,0.05 0.1,0.07l0.05,0.04l0.04,0.03l0.03,0.03l0.05,0.04l0.05,0.04l0.02,0.02l0.03,0.03l0.05,0.04l0.05,0.04l0.05,0.04c0.44,0.37 0.85,0.8 1.19,1.27l-9.03,-2.42l0.04,-0.02l0.04,-0.02l0.05,-0.02l0.05,-0.02c0.07,-0.03 0.14,-0.06 0.21,-0.08l0.06,-0.02l0.06,-0.02l0.05,-0.02l0.06,-0.02c0.05,-0.02 0.11,-0.04 0.16,-0.05l0.06,-0.02l0.05,-0.02l0.06,-0.02l0.05,-0.01l0.06,-0.02l0.05,-0.01l0.06,-0.01l0.06,-0.01l0.06,-0.01l0.06,-0.01l0.06,-0.01l0.06,-0.01l0.06,-0.01l0.06,-0.01l0.06,-0.01l0.06,-0.01l0.06,-0.01l0.06,-0.01l0.06,-0.01l0.06,-0.01l0.06,-0.01l0.06,-0.01l0.07,-0.01l0.06,-0.01l0.07,-0.01c0.06,-0.01 0.12,-0.01 0.17,-0.01l0.07,0l0.06,0l0.07,0l0.06,0l0.06,0l0.06,0l0.06,0l0.12,0z"/>');
var LogoNvidia = /* @__PURE__ */ createLogoIcon("logo-nvidia", "0 0 16 16", "currentColor", '<path d="M6.09,6v-0.89c0.09,-0.01 0.18,-0.01 0.26,-0.01c2.45,-0.08 4.06,2.11 4.06,2.11c0,0 -1.73,2.41 -3.59,2.41c-0.25,0 -0.49,-0.04 -0.72,-0.12v-2.72c0.96,0.12 1.15,0.54 1.72,1.49l1.27,-1.07c0,0 -0.93,-1.22 -2.5,-1.22c-0.17,0 -0.33,0 -0.5,0.02M6.09,3.04v1.34l0.26,-0.02c3.41,-0.12 5.63,2.79 5.63,2.79c0,0 -2.55,3.1 -5.21,3.1c-0.23,0 -0.46,-0.02 -0.68,-0.06v0.83c0.19,0.02 0.38,0.04 0.57,0.04c2.47,0 4.26,-1.26 6,-2.76c0.29,0.23 1.46,0.79 1.71,1.03c-1.65,1.38 -5.48,2.49 -7.66,2.49c-0.21,0 -0.41,-0.01 -0.61,-0.03v1.17h9.4v-9.92zM6.09,9.49v0.71c-2.29,-0.41 -2.92,-2.79 -2.92,-2.79c0,0 1.1,-1.21 2.92,-1.41v0.77h-0.01c-0.95,-0.12 -1.71,0.78 -1.71,0.78c0,0 0.42,1.51 1.71,1.94M2.04,7.31c0,0 1.35,-2 4.06,-2.21v-0.73c-3,0.24 -5.6,2.78 -5.6,2.78c0,0 1.47,4.25 5.59,4.64v-0.77c-3.02,-0.38 -4.06,-3.71 -4.06,-3.71z"/>');
var LogoOllama = /* @__PURE__ */ createLogoIcon("logo-ollama", "0 0 16 16", "currentColor", '<path d="M5.68,0.55C5.83,0.62 5.98,0.74 6.1,0.88C6.29,1.11 6.45,1.44 6.57,1.79C6.68,2.15 6.71,2.34 6.75,2.63C7.07,2.48 7.33,2.38 7.77,2.34L7.79,2.34C8.28,2.3 8.8,2.4 9.25,2.62C9.29,2.35 9.35,2.08 9.43,1.83C9.55,1.47 9.71,1.14 9.9,0.92C10.01,0.79 10.16,0.66 10.31,0.59C10.5,0.51 10.74,0.5 10.94,0.55C11.2,0.65 11.46,0.86 11.64,1.13C11.8,1.37 11.92,1.69 12,2.05C12.14,2.67 12.16,3.47 12.08,4.42C12.53,4.83 12.86,5.42 13.03,6.06C13.27,7.03 13.16,8.17 12.75,8.85C12.97,9.34 13.1,9.89 13.13,10.42L13.13,10.44C13.17,11.15 13.02,11.88 12.68,12.57C12.94,13.34 13.02,14.13 12.92,14.91L12.92,14.92C12.92,14.94 12.92,14.95 12.92,14.96C12.89,15.11 12.8,15.27 12.69,15.37C12.57,15.46 12.37,15.52 12.23,15.49C12.16,15.48 12.07,15.44 12.01,15.4C11.95,15.36 11.89,15.29 11.84,15.22C11.81,15.16 11.77,15.07 11.76,14.99C11.74,14.91 11.74,14.84 11.74,14.79C11.74,14.78 11.75,14.77 11.75,14.76C11.84,14.11 11.76,13.47 11.48,12.8C11.44,12.71 11.42,12.6 11.42,12.51C11.42,12.42 11.46,12.29 11.51,12.2C11.85,11.62 11.98,11.08 11.95,10.52C11.93,10.04 11.78,9.58 11.51,9.12C11.44,8.98 11.41,8.8 11.44,8.64C11.47,8.5 11.56,8.35 11.66,8.25C11.68,8.24 11.7,8.22 11.72,8.22C11.82,8.13 11.89,7.94 11.94,7.64C12.01,7.22 12,6.82 11.89,6.41C11.78,5.98 11.59,5.64 11.31,5.41C11,5.13 10.63,5.01 10.09,5.05C9.96,5.05 9.81,5 9.73,4.95C9.64,4.89 9.55,4.78 9.5,4.68C9.33,4.27 9.11,4 8.8,3.83C8.51,3.65 8.22,3.6 7.9,3.63C7.56,3.66 7.27,3.77 7.02,3.96C6.77,4.14 6.6,4.35 6.52,4.61C6.48,4.71 6.39,4.84 6.31,4.91C6.22,4.97 6.09,5.03 5.97,5.03C5.39,5.03 4.97,5.16 4.65,5.45C4.38,5.68 4.2,5.98 4.1,6.38C4.01,6.77 3.99,7.15 4.06,7.55C4.13,7.9 4.23,8.15 4.35,8.29C4.44,8.39 4.5,8.53 4.52,8.66C4.53,8.78 4.5,8.94 4.45,9.06C4.25,9.44 4.1,10.02 4.09,10.58C4.06,11.22 4.17,11.74 4.45,12.11L4.47,12.12C4.53,12.21 4.58,12.35 4.6,12.46C4.61,12.56 4.59,12.7 4.56,12.8C4.22,13.59 4.13,14.21 4.24,14.7C4.26,14.84 4.23,15.03 4.17,15.16C4.1,15.29 3.94,15.41 3.8,15.45C3.65,15.48 3.47,15.45 3.35,15.37C3.22,15.29 3.12,15.11 3.08,14.98C2.94,14.29 3.03,13.48 3.34,12.61C3.2,12.36 3.09,12.07 3.02,11.78C3.01,11.77 3.01,11.76 3.01,11.74C2.92,11.35 2.88,10.93 2.9,10.52C2.93,9.94 3.07,9.31 3.25,8.81C3.09,8.52 2.97,8.17 2.9,7.81C2.9,7.8 2.9,7.78 2.9,7.77L2.9,7.77C2.81,7.21 2.83,6.61 2.97,6.05C3.13,5.42 3.48,4.83 3.94,4.42C3.97,4.4 3.95,4.42 3.95,4.41C3.87,3.46 3.9,2.67 4.03,2.03C4.12,1.68 4.24,1.35 4.39,1.11C4.57,0.84 4.84,0.63 5.1,0.53C5.26,0.49 5.44,0.49 5.6,0.53C5.63,0.53 5.66,0.54 5.68,0.55ZM9.57,7.18C9.96,7.56 10.22,8.11 10.22,8.62C10.22,9.26 9.93,9.8 9.47,10.13C9.07,10.4 8.52,10.54 7.95,10.54C7.32,10.54 6.75,10.33 6.35,10C5.96,9.66 5.71,9.14 5.71,8.62C5.71,8.1 5.99,7.55 6.39,7.17C6.81,6.79 7.4,6.55 7.98,6.55C8.01,6.55 8.03,6.55 8.05,6.56C8.62,6.58 9.17,6.81 9.57,7.18ZM8.08,7.56C8.06,7.57 8.02,7.58 7.99,7.58C7.62,7.57 7.31,7.69 7.02,7.95C6.77,8.16 6.67,8.39 6.67,8.62C6.67,8.85 6.75,9.04 6.95,9.2C7.18,9.41 7.5,9.51 7.95,9.51C8.4,9.51 8.72,9.43 8.96,9.27C9.19,9.11 9.28,8.94 9.28,8.61C9.28,8.37 9.17,8.14 8.94,7.93C8.71,7.69 8.43,7.57 8.08,7.56ZM8.5,8.64L8.39,8.73L8.39,8.93C8.39,9.03 8.34,9.15 8.27,9.24C8.18,9.32 8.05,9.38 7.95,9.38C7.85,9.38 7.71,9.31 7.65,9.25C7.64,9.25 7.64,9.24 7.63,9.24C7.58,9.17 7.53,9.04 7.52,8.93L7.52,8.72L7.42,8.63C7.41,8.61 7.35,8.56 7.32,8.48C7.31,8.45 7.29,8.39 7.29,8.33C7.29,8.3 7.29,8.23 7.31,8.17C7.32,8.14 7.36,8.07 7.4,8.01C7.47,7.95 7.57,7.88 7.66,7.86C7.76,7.86 7.89,7.9 7.97,7.95C8.05,7.89 8.19,7.85 8.28,7.86C8.33,7.87 8.4,7.91 8.47,7.96C8.5,7.98 8.53,8 8.56,8.04C8.61,8.12 8.65,8.25 8.64,8.35C8.63,8.44 8.57,8.56 8.5,8.64ZM5.45,6.68C5.64,6.68 5.85,6.79 5.97,6.93C6.08,7.06 6.17,7.28 6.17,7.47C6.17,7.66 6.09,7.88 5.97,8.02C5.84,8.16 5.63,8.26 5.45,8.26C5.27,8.26 5.06,8.16 4.93,8.02C4.8,7.88 4.73,7.66 4.73,7.47C4.73,7.28 4.8,7.06 4.93,6.92C5.06,6.78 5.27,6.68 5.45,6.68ZM10.52,6.68C10.71,6.68 10.92,6.79 11.04,6.93C11.15,7.06 11.24,7.28 11.24,7.47C11.24,7.66 11.16,7.88 11.04,8.02C10.91,8.16 10.7,8.26 10.52,8.26C10.34,8.26 10.13,8.16 10,8.02C9.88,7.88 9.8,7.66 9.8,7.47C9.8,7.28 9.88,7.06 10,6.92C10.13,6.78 10.34,6.68 10.52,6.68ZM5.31,1.87C5.26,1.97 5.21,2.11 5.16,2.31C5.07,2.75 5.05,3.2 5.08,3.83C5.25,3.79 5.35,3.77 5.58,3.75C5.58,3.73 5.59,3.72 5.6,3.71C5.66,3.23 5.61,2.7 5.46,2.22C5.41,2.06 5.36,1.95 5.31,1.87ZM10.7,1.89C10.65,1.98 10.6,2.09 10.56,2.23C10.41,2.71 10.35,3.26 10.42,3.73C10.63,3.74 10.75,3.77 10.92,3.81C10.95,3.19 10.93,2.76 10.84,2.32C10.8,2.13 10.75,2 10.7,1.89Z"/>');
var LogoOpenai = /* @__PURE__ */ createLogoIcon("logo-openai", "0 0 16 16", "currentColor", '<path d="M14.42,6.64c0.34,-1.02 0.22,-2.14 -0.32,-3.07c-0.82,-1.43 -2.46,-2.16 -4.07,-1.81c-0.71,-0.81 -1.74,-1.26 -2.82,-1.26c-1.64,0 -3.1,1.05 -3.61,2.62c-1.06,0.22 -1.97,0.88 -2.5,1.81c-0.82,1.42 -0.64,3.21 0.47,4.43c-0.34,1.02 -0.22,2.14 0.32,3.07c0.82,1.43 2.46,2.16 4.07,1.81c0.71,0.81 1.74,1.26 2.82,1.26c1.64,0 3.1,-1.05 3.61,-2.62c1.06,-0.22 1.97,-0.88 2.5,-1.81c0.82,-1.42 0.64,-3.21 -0.47,-4.43zM8.79,14.52c-0.66,0 -1.29,-0.23 -1.8,-0.65c0.02,-0.01 0.06,-0.03 0.09,-0.05l2.99,-1.73c0.15,-0.09 0.25,-0.25 0.25,-0.43v-4.21l1.26,0.73c0.01,0.01 0.02,0.02 0.02,0.03v3.49c0,1.55 -1.26,2.81 -2.81,2.81zM2.75,11.94c-0.33,-0.57 -0.45,-1.24 -0.34,-1.88c0.02,0.01 0.06,0.04 0.09,0.05l2.99,1.73c0.15,0.09 0.34,0.09 0.49,0l3.65,-2.11v1.46c0,0.02 -0.01,0.03 -0.02,0.04l-3.02,1.74c-1.34,0.77 -3.06,0.31 -3.84,-1.03zM1.96,5.42c0.33,-0.57 0.85,-1.01 1.46,-1.23c0,0.03 0,0.07 0,0.1v3.45c0,0.18 0.09,0.34 0.25,0.42l3.65,2.11l-1.26,0.73c-0.01,0.01 -0.03,0.01 -0.04,0l-3.02,-1.74c-1.34,-0.78 -1.8,-2.49 -1.03,-3.84zM12.33,7.83l-3.65,-2.11l1.26,-0.73c0.01,-0.01 0.03,-0.01 0.04,0l3.02,1.74c1.34,0.78 1.81,2.5 1.03,3.84c-0.33,0.57 -0.85,1.01 -1.46,1.23v-3.55c0,-0.18 -0.09,-0.34 -0.24,-0.42zM13.59,5.94c-0.02,-0.01 -0.06,-0.04 -0.09,-0.05l-2.99,-1.73c-0.15,-0.09 -0.34,-0.09 -0.49,0l-3.65,2.11v-1.46c0,-0.02 0.01,-0.03 0.02,-0.04l3.02,-1.74c1.34,-0.78 3.06,-0.31 3.84,1.03c0.33,0.57 0.45,1.23 0.34,1.88zM5.69,8.54l-1.26,-0.73c-0.01,-0.01 -0.02,-0.02 -0.02,-0.03v-3.49c0,-1.55 1.26,-2.81 2.81,-2.81c0.66,0 1.29,0.23 1.8,0.65c-0.02,0.01 -0.06,0.03 -0.09,0.05l-2.99,1.73c-0.15,0.09 -0.25,0.25 -0.25,0.42l0,4.21zM6.38,7.06l1.62,-0.94l1.62,0.94v1.88l-1.62,0.94l-1.62,-0.94z"/>');
var LogoOpenrouter = /* @__PURE__ */ createLogoIcon("logo-openrouter", "0 0 16 16", "currentColor", '<path d="M10.04,5.7c-0.82,0.05 -1.41,0.18 -2.28,0.84c-0.84,0.59 -1.27,0.9 -1.6,1.12c-0.22,0.14 -0.39,0.25 -0.6,0.37c0.17,0.1 0.33,0.2 0.52,0.32c0.33,0.22 0.76,0.52 1.6,1.12c0.32,0.29 0.61,0.49 0.91,0.63l0.85,0.26c0.54,0.08 1.12,0.04 1.82,-0.02v-1.31l4.18,2.42l-4.18,2.42l0,-1.17c-1.54,0.01 -3.05,-0.09 -4.98,-1.24c-0.84,-0.59 -1.24,-0.88 -1.53,-1.07c-0.27,-0.18 -0.44,-0.28 -0.84,-0.5c-0.41,-0.23 -1.4,-0.49 -2.08,-0.65c-0.01,0 -0.01,0 -0.02,0l0,0c-0.36,-0.08 -0.63,-0.14 -0.67,-0.15c0.1,0 0.4,-0.65 0.67,-1.23l0,-1.04c0.27,0.01 1.52,-0.28 2.18,-0.65c0.4,-0.23 0.57,-0.32 0.84,-0.5c0.29,-0.19 0.7,-0.48 1.53,-1.07c1.72,-1.03 3.76,-1.14 4.98,-1.1l0,-1.32l4.18,2.42l-4.18,2.42l0,-1.29c-0.51,-0.01 -1,-0.01 -1.29,0.01zM1.11,9.06c0,0 0,0 0.01,0c0,0 0,0 -0.01,0z"/>');
var LogoPerplexity = /* @__PURE__ */ createLogoIcon("logo-perplexity", "0 0 16 16", "currentColor", '<path d="M8,0.5c0.1,0 0.19,0.08 0.19,0.19v4.08l3.53,-3.44c0.05,-0.05 0.13,-0.07 0.2,-0.04c0.07,0.03 0.11,0.1 0.11,0.17l0,3.56h1.42c0.1,0 0.19,0.08 0.19,0.19v5.56c0,0.1 -0.08,0.19 -0.19,0.19l-1.42,0v3.57c0,0.08 -0.05,0.14 -0.12,0.17c-0.07,0.03 -0.15,0.01 -0.2,-0.04l-3.53,-3.56v4.21c0,0.1 -0.08,0.19 -0.19,0.19c-0.1,0 -0.19,-0.08 -0.19,-0.19v-4.21l-3.53,3.56c-0.05,0.05 -0.13,0.07 -0.2,0.04c-0.07,-0.03 -0.12,-0.1 -0.12,-0.17l0,-3.57h-1.42c-0.1,0 -0.19,-0.08 -0.19,-0.19v-5.56c0,-0.1 0.08,-0.19 0.19,-0.19h1.42v-3.56c0,-0.08 0.05,-0.14 0.11,-0.17c0.07,-0.03 0.15,-0.01 0.2,0.04l3.53,3.44v-4.08c0,-0.1 0.08,-0.19 0.19,-0.19zM13.27,10.59v-5.18h-4.82l3.54,3.59c0.03,0.04 0.05,0.08 0.05,0.13v1.46zM11.66,1.91l-3.2,3.11l3.2,0zM3.96,9.13c0,-0.05 0.02,-0.1 0.05,-0.13l3.54,-3.59l-4.82,0v5.18l1.23,0zM4.34,1.91v3.11l3.2,0zM4.34,9.21l0,4.87l3.48,-3.5v-4.9zM11.66,14.08l0,-4.87l-3.48,-3.53v4.9z"/>');
var LogoQwen = /* @__PURE__ */ createLogoIcon("logo-qwen", "0 0 16 16", "currentColor", '<path d="M9.49,10.64c-0.6,0.03 -0.54,-0.29 -0.19,-0.77c0.82,-1.1 2.39,-2.65 2.44,-3.74c0.09,-1.43 -1.34,-1.89 -2.81,-1.88c-1.03,0.01 -2.09,0.31 -2.81,0.57c-2.5,0.88 -4.06,2.29 -5.05,3.86c-1.05,1.55 -0.7,3.03 1.51,3.08c1.7,-0.07 2.8,-0.54 3.95,-1.13c0.01,0 -3.18,0.91 -4.35,0.24l0,0c-0.12,-0.07 -0.25,-0.16 -0.29,-0.43c-0.01,-0.55 0.91,-1.13 1.43,-1.31v-0.96c0.39,0.15 0.8,0.23 1.22,0.23c0.79,0 1.56,-0.28 2.17,-0.79c0.02,0.08 0.03,0.17 0.03,0.28h0.23c0.03,-0.25 -0.11,-0.44 -0.11,-0.44c-0.21,-0.33 -0.57,-0.32 -0.57,-0.32c0,0 0.2,0.09 0.33,0.29c-0.81,0.68 -1.91,0.9 -2.92,0.58l0.76,-0.75l-0.21,-0.55c1.52,-0.53 2.8,-0.94 4.88,-1.3l-0.47,-0.39l0.24,-0.15c1.26,0.35 2.08,0.62 2.03,1.28c-0.03,0.13 -0.07,0.26 -0.13,0.38c-0.36,0.72 -1.45,1.93 -1.89,2.44c-0.29,0.33 -0.57,0.66 -0.78,0.98c-0.21,0.31 -0.34,0.61 -0.34,0.89c0.03,2.19 6.46,-1.02 7.7,-1.88c-1.84,0.79 -3.82,1.56 -6.01,1.7z"/>');
var LogoSalesforce = /* @__PURE__ */ createLogoIcon("logo-salesforce", "0 0 16 16", "currentColor", '<path d="M6.75,3.88c0.5,-0.52 1.18,-0.82 1.9,-0.82c0.98,0 1.85,0.56 2.31,1.38c0.39,-0.19 0.84,-0.28 1.31,-0.28c1.78,0 3.22,1.46 3.22,3.26c0,1.8 -1.44,3.26 -3.24,3.26c-0.22,0 -0.43,-0.03 -0.64,-0.07c-0.41,0.75 -1.2,1.22 -2.06,1.22c-0.37,0 -0.72,-0.09 -1.03,-0.23c-0.42,1 -1.4,1.64 -2.48,1.64c-1.13,0 -2.14,-0.7 -2.53,-1.76c-0.17,0.04 -0.34,0.05 -0.52,0.05c-1.38,0 -2.5,-1.12 -2.5,-2.53c0,-0.94 0.51,-1.75 1.26,-2.19c-0.16,-0.36 -0.24,-0.75 -0.24,-1.15c0,-1.61 1.31,-2.91 2.91,-2.91c0.96,0 1.78,0.44 2.33,1.13"/>');
var LogoSambanova = /* @__PURE__ */ createLogoIcon("logo-sambanova", "0 0 16 16", "currentColor", '<path d="M13.43,3.57l0.32,-1.21l-11.95,7.47c-0.19,0.12 -0.43,0.06 -0.55,-0.13c-0.12,-0.19 -0.06,-0.43 0.13,-0.55l12.03,-7.52l-1.3,-0.35c-0.21,-0.06 -0.34,-0.28 -0.28,-0.49c0.06,-0.21 0.28,-0.34 0.49,-0.28l2.19,0.59c0.01,0 0.01,0 0.02,0.01c0.04,0.01 0.08,0.03 0.12,0.06c0.03,0.03 0.06,0.06 0.09,0.09c0,0.01 0.01,0.01 0.01,0.02c0.03,0.05 0.05,0.1 0.05,0.15c0.01,0.05 0.01,0.1 -0.01,0.16c0,0 0,0 0,0.01l-0.59,2.19c-0.06,0.21 -0.28,0.34 -0.49,0.28c-0.21,-0.06 -0.34,-0.28 -0.28,-0.49zM11.2,5.89h3.2c0.22,0 0.4,0.18 0.4,0.4v8.81c0,0.22 -0.18,0.4 -0.4,0.4h-12.81c-0.22,0 -0.4,-0.18 -0.4,-0.4v-2.4c0,-0.22 0.18,-0.4 0.4,-0.4l2.8,0v-2c0,-0.22 0.18,-0.4 0.4,-0.4h2.8v-2c0,-0.22 0.18,-0.4 0.4,-0.4l2.8,0v-1.2c0,-0.22 0.18,-0.4 0.4,-0.4z"/>');
var LogoTogetherAi = /* @__PURE__ */ createLogoIcon("logo-together-ai", "0 0 16 16", "currentColor", '<path d="M13.62,8c-1.79,1.04 -4.09,0.42 -5.12,-1.37c-0.31,-0.54 -0.48,-1.13 -0.5,-1.71h3.75v-0.32l-3.75,0c0.05,-1.24 0.72,-2.42 1.87,-3.08c1.79,-1.04 4.09,-0.42 5.12,1.37c1.04,1.79 0.42,4.09 -1.37,5.12zM6.12,1.51c1.79,1.04 2.41,3.33 1.37,5.12c-0.31,0.54 -0.74,0.98 -1.23,1.29l-1.87,-3.24l-0.28,0.16l1.87,3.25c-1.1,0.57 -2.45,0.59 -3.61,-0.08c-1.79,-1.04 -2.41,-3.33 -1.37,-5.12c1.04,-1.79 3.33,-2.41 5.12,-1.37zM8,15c-2.07,0 -3.75,-1.68 -3.75,-3.75c0,-2.07 1.68,-3.75 3.75,-3.75c0.63,0 1.21,0.15 1.73,0.42l-1.87,3.24l0.28,0.16l1.88,-3.24c1.05,0.66 1.73,1.83 1.73,3.16c0,2.07 -1.68,3.75 -3.75,3.75z"/>');
var LogoVllm = /* @__PURE__ */ createLogoIcon("logo-vllm", "0 0 16 16", "currentColor", '<path d="M15.25,0.75l-3.91,14.75h-4.16v0h-0.4v0l-0.12,-0.25l-0.12,0v0l0,0v0l0,0h0l0,0l-5.8,-11.59l5.8,0v0.25h0.25v10.4l2.86,-10.98l5.36,-2.82l-0.12,0.44zM6.54,15.01l0,0v0.25l0,0z"/>');
var LogoXai = /* @__PURE__ */ createLogoIcon("logo-xai", "0 0 16 16", "currentColor", '<path d="M12.24,5.33l0.26,10.17h2.07l0.26,-13.87zM14.83,0.5h-3.16l-4.97,7.09l1.58,2.26zM1.17,15.5h3.16l1.58,-2.26l-1.58,-2.26zM1.17,5.33l7.12,10.17h3.16l-7.12,-10.17z"/>');
var LogoZapier = /* @__PURE__ */ createLogoIcon("logo-zapier", "0 0 16 16", "currentColor", '<path d="M3.1,0.5c-0.69,0 -1.35,0.27 -1.84,0.76c-0.49,0.49 -0.76,1.15 -0.76,1.84v9.8c0,0.69 0.27,1.35 0.76,1.84c0.49,0.49 1.15,0.76 1.84,0.76h9.8c0.69,0 1.35,-0.27 1.84,-0.76c0.49,-0.49 0.76,-1.15 0.76,-1.84v-9.8c0,-0.69 -0.27,-1.35 -0.76,-1.84c-0.49,-0.49 -1.15,-0.76 -1.84,-0.76zM9.73,5.98h0.02c0.05,0 0.1,0.01 0.14,0.02c0.05,0.02 0.09,0.04 0.13,0.08c0.07,0.07 0.1,0.17 0.1,0.27c0,0.1 -0.03,0.2 -0.1,0.27c-0.04,0.04 -0.08,0.06 -0.13,0.08c-0.05,0.02 -0.09,0.03 -0.14,0.03c-0.05,0 -0.1,-0.01 -0.15,-0.03c-0.09,-0.04 -0.17,-0.11 -0.21,-0.2c-0.02,-0.05 -0.03,-0.1 -0.02,-0.15c0,-0.1 0.04,-0.2 0.11,-0.27c0.07,-0.06 0.16,-0.1 0.25,-0.1zM11.51,6.96c0.02,0 0.04,0 0.06,0c0.2,-0.01 0.4,0.04 0.59,0.14c0.15,0.09 0.27,0.22 0.34,0.38c0.08,0.17 0.12,0.36 0.12,0.55v0.12c0,0.05 0,0.09 0,0.14h-1.56c0,0.14 0.05,0.28 0.13,0.4c0.1,0.12 0.25,0.18 0.4,0.17c0.11,0.01 0.22,-0.02 0.3,-0.08c0.07,-0.05 0.12,-0.12 0.14,-0.2l0.57,0.16c-0.03,0.12 -0.09,0.24 -0.17,0.34c-0.09,0.1 -0.2,0.18 -0.33,0.22c-0.17,0.06 -0.34,0.09 -0.52,0.08c-0.22,0.01 -0.43,-0.05 -0.63,-0.15c-0.18,-0.1 -0.33,-0.25 -0.42,-0.44c-0.1,-0.2 -0.15,-0.42 -0.14,-0.65c-0.02,-0.32 0.09,-0.63 0.3,-0.87c0.22,-0.2 0.51,-0.31 0.81,-0.3zM5.51,6.97c0.1,0 0.2,0.02 0.3,0.05c0.13,0.04 0.25,0.11 0.35,0.2c0.16,0.19 0.25,0.43 0.23,0.68v1.42h-0.56l-0.07,-0.44h-0.04c-0.04,0.1 -0.1,0.19 -0.17,0.27c-0.07,0.07 -0.15,0.13 -0.23,0.16c-0.09,0.04 -0.19,0.06 -0.28,0.05c-0.19,0.01 -0.39,-0.05 -0.54,-0.16c-0.14,-0.13 -0.22,-0.31 -0.21,-0.5c0,-0.09 0.01,-0.18 0.05,-0.27c0.03,-0.09 0.09,-0.16 0.15,-0.23c0.19,-0.14 0.42,-0.21 0.65,-0.19h0.59v-0.11c0.01,-0.1 -0.02,-0.2 -0.08,-0.28c-0.07,-0.07 -0.17,-0.11 -0.27,-0.1c-0.08,0 -0.16,0.01 -0.24,0.05c-0.06,0.04 -0.1,0.09 -0.12,0.16l-0.62,-0.09c0.02,-0.13 0.08,-0.25 0.16,-0.35c0.09,-0.11 0.2,-0.19 0.33,-0.24c0.16,-0.06 0.34,-0.08 0.51,-0.08c0.03,0 0.07,0 0.1,0zM8.25,6.98c0.11,0 0.22,0.02 0.32,0.07c0.11,0.05 0.21,0.13 0.29,0.23c0.16,0.26 0.24,0.57 0.22,0.88c0.02,0.32 -0.06,0.63 -0.22,0.9c-0.14,0.21 -0.38,0.33 -0.63,0.32c-0.13,0 -0.25,-0.03 -0.36,-0.08c-0.13,-0.06 -0.23,-0.16 -0.3,-0.29c-0.03,-0.05 -0.05,-0.1 -0.07,-0.15h-0.03l0,1.11h-0.66v-2.95h0.56l0.07,0.5h0.04c0.04,-0.13 0.11,-0.25 0.2,-0.35c0.14,-0.14 0.33,-0.22 0.53,-0.21h0.05zM12.97,7.03h0.56l0.07,0.5h0.03c0.03,-0.11 0.08,-0.21 0.15,-0.3c0.05,-0.07 0.12,-0.12 0.2,-0.15c0.08,-0.04 0.16,-0.05 0.24,-0.05h0.15v0.66h-0.25c-0.06,-0.01 -0.13,-0.01 -0.2,0c-0.06,0.02 -0.12,0.05 -0.17,0.1c-0.05,0.04 -0.09,0.1 -0.11,0.16c-0.02,0.06 -0.03,0.13 -0.02,0.2v1.17h-0.66zM2.03,7.03h2.04v0.56l-1.23,1.1l0.02,0.07h1.23l0.03,0.56h-2.11v-0.56l1.21,-1.1l-0.03,-0.07h-1.15zM9.41,7.03h0.66v2.29h-0.66zM11.56,7.46l0.01,0.01c-0.07,-0.01 -0.15,0 -0.22,0.03c-0.07,0.03 -0.13,0.07 -0.18,0.13c-0.07,0.1 -0.11,0.21 -0.12,0.33h0.97c-0.02,-0.33 -0.16,-0.49 -0.46,-0.49zM7.99,7.56c-0.02,0 -0.04,0 -0.05,0c-0.07,0 -0.13,0.01 -0.19,0.03c-0.06,0.03 -0.12,0.07 -0.16,0.12c-0.09,0.12 -0.14,0.28 -0.13,0.43v0.04c-0.01,0.16 0.04,0.32 0.13,0.44c0.04,0.05 0.1,0.1 0.16,0.12c0.06,0.03 0.13,0.04 0.2,0.04c0.14,0.01 0.28,-0.05 0.36,-0.17c0.09,-0.14 0.13,-0.3 0.12,-0.46c0.01,-0.16 -0.03,-0.31 -0.11,-0.44c-0.08,-0.1 -0.19,-0.16 -0.31,-0.16zM5.17,8.35c-0.06,0 -0.12,0.03 -0.17,0.06c-0.05,0.05 -0.07,0.11 -0.07,0.17c0,0.03 0,0.07 0.02,0.1c0.01,0.03 0.03,0.06 0.05,0.08c0.07,0.05 0.16,0.08 0.25,0.07v0c0.13,0 0.25,-0.04 0.35,-0.11c0.09,-0.07 0.13,-0.18 0.13,-0.29v-0.09z"/>');
var LogoZendesk = /* @__PURE__ */ createLogoIcon("logo-zendesk", "0 0 16 16", "currentColor", '<path d="M8.57,2.31v8.37l6.93,-8.37h-6.93zM0.5,2.32c0,1.91 1.55,3.47 3.46,3.47c1.91,0 3.46,-1.55 3.46,-3.46zM7.43,5.32l-6.93,8.36h6.93zM12.04,10.22c-1.91,0 -3.46,1.55 -3.46,3.46h6.93c0,-1.91 -1.55,-3.46 -3.46,-3.46z"/>');
var WrapText = /* @__PURE__ */ createStrokeIcon(
  "wrap-text",
  "0 0 16 16",
  "none",
  '<g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3.5H14M2 7.5H11.5A2.5 2.5 0 0 1 11.5 12.5H8M2 11.5H4.5"/><path d="M10 10.5L8 12.5L10 14.5"/></g>'
);
export {
  Account,
  Add,
  Agent,
  AgentCircle,
  AgentLock,
  AgentSquare,
  Agents,
  AgentsSwarm,
  AlarmClock,
  AlarmClockFill,
  Archive,
  ArmyBase,
  ArrowBlockDown,
  ArrowBlockDownFill,
  ArrowBlockLeft,
  ArrowBlockLeftFill,
  ArrowBlockLineDown,
  ArrowBlockLineDownFill,
  ArrowBlockLineLeft,
  ArrowBlockLineLeftFill,
  ArrowBlockLineRight,
  ArrowBlockLineRightFill,
  ArrowBlockLineUp,
  ArrowBlockLineUpFill,
  ArrowBlockRight,
  ArrowBlockRightFill,
  ArrowBlockUp,
  ArrowBlockUpFill,
  ArrowBracketFromDown,
  ArrowBracketFromLeft,
  ArrowBracketFromRight,
  ArrowBracketFromUp,
  ArrowBracketFromUpDashed,
  ArrowBracketToDown,
  ArrowBracketToLeft,
  ArrowBracketToRight,
  ArrowBracketToUp,
  ArrowCcw,
  ArrowCircleDown,
  ArrowCircleDownFill,
  ArrowCircleLeft,
  ArrowCircleLeftFill,
  ArrowCircleRight,
  ArrowCircleRightFill,
  ArrowCircleUp,
  ArrowCircleUpFill,
  ArrowCw,
  ArrowDown,
  ArrowLeft,
  ArrowLeftDown,
  ArrowLeftUp,
  ArrowRight,
  ArrowRightDown,
  ArrowRightUp,
  ArrowSquareDown,
  ArrowSquareDownFill,
  ArrowSquareFromDown,
  ArrowSquareFromLeft,
  ArrowSquareFromRight,
  ArrowSquareFromUp,
  ArrowSquareLeft,
  ArrowSquareLeftDown,
  ArrowSquareLeftDownFill,
  ArrowSquareLeftFill,
  ArrowSquareLeftUp,
  ArrowSquareLeftUpFill,
  ArrowSquareRight,
  ArrowSquareRightDown,
  ArrowSquareRightDownFill,
  ArrowSquareRightFill,
  ArrowSquareRightUp,
  ArrowSquareRightUpFill,
  ArrowSquareToDown,
  ArrowSquareToLeft,
  ArrowSquareToRight,
  ArrowSquareToUp,
  ArrowSquareUp,
  ArrowSquareUpFill,
  ArrowSwap,
  ArrowUUpLeft,
  ArrowUUpRight,
  ArrowUp,
  ArrowsBothHorizontal,
  ArrowsBothVertical,
  ArrowsCcw,
  ArrowsCcwAngular,
  ArrowsContract,
  ArrowsContractSimple,
  ArrowsCw,
  ArrowsDownUp,
  ArrowsExpand,
  ArrowsExpandSimple,
  ArrowsLeftRight,
  ArrowsOutCardinal,
  Asterisk,
  At,
  Atom,
  AtomFill,
  Bandaid,
  Banknote,
  BanknotesStack,
  Barbell,
  Basketball,
  BeachUmbrella,
  Beaker,
  BeakerStop,
  Beehouse,
  Bell,
  BellDot,
  BellSlash,
  Binary,
  Binoculars,
  Bluetooth,
  BoardKanban,
  BoardKanbanFill,
  Book,
  BookOpen,
  BookOpenFill,
  Bookmark,
  BookmarkFill,
  Books,
  Bowtie,
  BowtieFill,
  Bracket,
  BracketDot,
  BracketError,
  BracketsCurly,
  BracketsSquare,
  Brain,
  BrainHourglass,
  BrainSimple,
  BrainSimplest,
  BrainSlash,
  Briefcase,
  Browser,
  BrowserFill,
  Browsers,
  BrowsersFill,
  Brush,
  Bug,
  BugFill,
  Bugbot,
  Building,
  Buildings,
  Bullseye,
  Calculator,
  Calendar,
  CalendarHourglass,
  Camera,
  CameraFill,
  Car,
  Cardholder,
  Castle,
  Cd,
  CdFill,
  ChartBars,
  ChartLine,
  ChartPie,
  ChartPieFill,
  ChartPyramid,
  ChartScatter,
  ChatBubble,
  ChatBubbleChevronsLeftRight,
  ChatBubbleChevronsLeftRightFill,
  ChatBubbleEllipsis,
  ChatBubbleEllipsisFill,
  ChatBubbleExclamation,
  ChatBubbleFill,
  ChatBubblePencil,
  ChatBubbleQuestion,
  ChatBubbleQuestionFill,
  ChatBubbles,
  ChatBubblesFill,
  ChatBubblesGrid,
  Check,
  CheckCircle,
  CheckCircleFill,
  CheckSmall,
  CheckSquare,
  CheckSquareFill,
  Checks,
  ChefHat,
  ChessKing,
  ChessTower,
  ChevronCircleDown,
  ChevronCircleDownFill,
  ChevronCircleLeft,
  ChevronCircleLeftFill,
  ChevronCircleRight,
  ChevronCircleRightFill,
  ChevronCircleUp,
  ChevronCircleUpFill,
  ChevronDown,
  ChevronDownMedium,
  ChevronDownSmall,
  ChevronLeft,
  ChevronLeftMedium,
  ChevronLeftSmall,
  ChevronRight,
  ChevronRightMedium,
  ChevronRightSmall,
  ChevronUp,
  ChevronUpDownMedium,
  ChevronUpDownSmall,
  ChevronUpMedium,
  ChevronUpSmall,
  ChevronsDown,
  ChevronsDownUp,
  ChevronsLeft,
  ChevronsLeftRight,
  ChevronsRight,
  ChevronsRightDottedLeft,
  ChevronsUp,
  ChevronsUpDown,
  Chip,
  ChipSimple,
  Circle,
  CircleCircle,
  CircleCircleFill,
  CircleDashed,
  CircleFill,
  Circles,
  CirclesCheck,
  CirclesFill,
  Clipboard,
  Clock,
  ClockFill,
  Clone,
  CloneFill,
  Close,
  Cloud,
  CloudArrowDown,
  CloudArrowUp,
  CloudFill,
  Code,
  CodeSimple,
  Cog,
  CogFill,
  Collection,
  CollectionFill,
  CollectionPlus,
  CollectionPlusFill,
  ColorMode,
  ColorModeFill,
  Command,
  Comment,
  CommentDashed,
  CommentDot,
  Comments,
  Compass,
  CompassCheck,
  CompassDot,
  CompassFill,
  Cookie,
  CookieFill,
  Copy,
  CopyFill,
  CornersIn,
  CornersOut,
  CornersOutCheck,
  CornersOutSparkle,
  CostHigh,
  CostLow,
  CostMedium,
  CreditCard,
  CreditCardFill,
  CrossMedical,
  Crosshair,
  Crown,
  CrownFill,
  CrystalBall,
  Cube,
  CubeCoordinates,
  CubeFill,
  CubeNodes,
  CubeNodesFill,
  CubeTransparent,
  CubeTransparentFill,
  CurrencyBtc,
  CurrencyDollar,
  CurrencyEth,
  CurrencyEthFill,
  CursorLogoFill,
  CursorText,
  Cutlery,
  Cylinder,
  Dashboard,
  Database,
  DatabaseFill,
  DatabaseNetwork,
  DebugRestart,
  DebugStart,
  DebugStartFill,
  DebugStop,
  DebugStopFill,
  DeckchairUmbrella,
  DeviceCamera,
  DeviceCameraFill,
  DeviceCameraVideo,
  DeviceCameraVideoFill,
  Diagram,
  Diff,
  DiffAdded,
  DiffAddedFill,
  DiffFill,
  DiffIgnored,
  DiffIgnoredFill,
  DiffModified,
  DiffModifiedFill,
  DiffMultiple,
  DiffMultipleFill,
  DiffRemoved,
  DiffRemovedFill,
  DiffRenamed,
  DiffRenamedFill,
  DiffSingle,
  DiffSingleArrowRightUp,
  DiffSingleDot,
  DiffSingleFill,
  Discard,
  Display,
  DisplayCheck,
  DisplayCircle,
  DisplayConnect,
  DisplayFill,
  DisplayPlay,
  DisplayWaves,
  Displays,
  DisplaysFill,
  Dot,
  Dots3Horizontal,
  Dots3Vertical,
  Drop,
  DropFill,
  Easel,
  Edit,
  Elephant,
  ElephantFill,
  EnvelopeOpen,
  Eraser,
  Error,
  ErrorFill,
  ExclamationCircle,
  ExclamationCircleFill,
  ExclamationTriangle,
  ExecutionParallel,
  ExecutionSequential,
  Extensions,
  ExtensionsFill,
  Eye,
  EyeClosed,
  EyeFill,
  EyeSlash,
  FastBackward,
  FastForward,
  File,
  FileAdd,
  FileArrowRightUp,
  FileChevronsLeftRight,
  FileFill,
  FileImage,
  FileList,
  FileLock,
  FilePdf,
  FileText,
  FileTextFill,
  FileTypeAdobeIllustrator,
  FileTypeAdobePhotoshop,
  FileTypeBabel,
  FileTypeBazel,
  FileTypeBazelFill,
  FileTypeBevy,
  FileTypeBevyFill,
  FileTypeBicep,
  FileTypeBicepFill,
  FileTypeBiomejs,
  FileTypeBiomejsFill,
  FileTypeBower,
  FileTypeBowerFill,
  FileTypeBun,
  FileTypeBunFill,
  FileTypeCPlusPlus,
  FileTypeCSharp,
  FileTypeClojure,
  FileTypeClojureFill,
  FileTypeCrystal,
  FileTypeCrystalFill,
  FileTypeCuda,
  FileTypeDart,
  FileTypeDartFill,
  FileTypeDocker,
  FileTypeDockerFill,
  FileTypeEjs,
  FileTypeElixir,
  FileTypeElixirFill,
  FileTypeEslint,
  FileTypeEslintFill,
  FileTypeFSharp,
  FileTypeFSharpFill,
  FileTypeFirebase,
  FileTypeFirebaseFill,
  FileTypeGeckodriver,
  FileTypeGeckodriverFill,
  FileTypeGitMeta,
  FileTypeGitMetaFill,
  FileTypeGo,
  FileTypeGodot,
  FileTypeGodotFill,
  FileTypeGrails,
  FileTypeGrailsFill,
  FileTypeGraphql,
  FileTypeGraphqlFill,
  FileTypeGroovy,
  FileTypeGroovyFill,
  FileTypeGrunt,
  FileTypeGruntFill,
  FileTypeGulp,
  FileTypeHaml,
  FileTypeHamlFill,
  FileTypeHandlebars,
  FileTypeHandlebarsFill,
  FileTypeHaskell,
  FileTypeIonic,
  FileTypeIonicFill,
  FileTypeJava,
  FileTypeJavascript,
  FileTypeJulia,
  FileTypeJuliaFill,
  FileTypeJupyter,
  FileTypeJupyterFill,
  FileTypeKarma,
  FileTypeKotlin,
  FileTypeKotlinFill,
  FileTypeLatex,
  FileTypeLiquid,
  FileTypeLiquidFill,
  FileTypeMaven,
  FileTypeMavenFill,
  FileTypeMustache,
  FileTypeNpm,
  FileTypeNpmFill,
  FileTypeNunjucks,
  FileTypeOcaml,
  FileTypeOcamlFill,
  FileTypeOdata,
  FileTypeOdataFill,
  FileTypePdf,
  FileTypePerl,
  FileTypePerlFill,
  FileTypePlatformio,
  FileTypePlatformioFill,
  FileTypePowershell,
  FileTypePowershellFill,
  FileTypePrettier,
  FileTypePrettierFill,
  FileTypePrisma,
  FileTypePrismaFill,
  FileTypeProlog,
  FileTypePrologFill,
  FileTypePuppet,
  FileTypePuppetFill,
  FileTypePython,
  FileTypePythonFill,
  FileTypeReason,
  FileTypeRescript,
  FileTypeRescriptFill,
  FileTypeRollup,
  FileTypeRollupFill,
  FileTypeRust,
  FileTypeRustFill,
  FileTypeSass,
  FileTypeSbt,
  FileTypeScala,
  FileTypeScalaFill,
  FileTypeSlim,
  FileTypeSlimFill,
  FileTypeStylus,
  FileTypeSublime,
  FileTypeSublimeFill,
  FileTypeSvelte,
  FileTypeSwift,
  FileTypeSwiftFill,
  FileTypeTerraform,
  FileTypeTerraformFill,
  FileTypeTypescript,
  FileTypeVala,
  FileTypeVite,
  FileTypeViteFill,
  FileTypeVsc,
  FileTypeVscFill,
  FileTypeVue,
  FileTypeVueFill,
  FileTypeWebAssembly,
  FileTypeWebAssemblyFill,
  FileTypeWebpack,
  FileTypeWebpackFill,
  FileTypeWindows,
  FileTypeWindowsFill,
  FileTypeYarn,
  FileTypeYarnFill,
  FileTypeZig,
  Files,
  FilesFill,
  FilmReel,
  FilmStrip,
  FilmStripFill,
  Filter,
  FilterSimple,
  Flag,
  FlagFill,
  FlagHill,
  Flame,
  FloppyDisc,
  FloppyDiscFill,
  FoldDashed,
  Folder,
  FolderArrowRightUp,
  FolderCheck,
  FolderDashed,
  FolderFill,
  FolderLibrary,
  FolderOpen,
  FolderPlus,
  Folders,
  Fork,
  GameController,
  GameControllerRetro,
  Gauge,
  Gem,
  GemFill,
  Gift,
  GitBranch,
  GitBranchFill,
  GitCommit,
  GitCommitFill,
  GitCommitHorizontal,
  GitCommitHorizontalFill,
  GitCompare,
  GitCompareFill,
  GitFetch,
  GitFork,
  GitForkFill,
  GitMerge,
  GitMergeFill,
  GitPull,
  GitPullFill,
  GitPullRequest,
  GitPullRequestClosed,
  GitPullRequestClosedFill,
  GitPullRequestCreate,
  GitPullRequestCreateFill,
  GitPullRequestDone,
  GitPullRequestDoneFill,
  GitPullRequestDraft,
  GitPullRequestDraftFill,
  GitPullRequestFill,
  GitPush,
  GitPushFill,
  Globe,
  GlobeFill,
  GraduationCap,
  Graph,
  GraphLine,
  GraphScatter,
  Grid,
  GridPlus,
  GridSparkle,
  Gripper,
  Hamburger,
  Hammer,
  Hash,
  Hat,
  Headphones,
  Headset,
  Heart,
  HeartFill,
  Hexagon,
  HexagonFill,
  History,
  Hourglass,
  House,
  ICircle,
  ICircleFill,
  Image,
  ImageFill,
  ImageSquare,
  ImageSquareFill,
  Inbox,
  Infinity,
  Inspect,
  Issue,
  IssueClosed,
  IssueClosedFill,
  IssueDraft,
  Joystick,
  Json,
  Key,
  Keyboard,
  KeyboardTab,
  Laptop,
  LaptopFill,
  Layers,
  LayersFill,
  LayoutBento,
  LayoutDialog,
  LayoutEmpty,
  LayoutFloatingWindow,
  LayoutPanelBottom,
  LayoutPanelBottomDock,
  LayoutPanelBottomFill,
  LayoutPanelBottomOn,
  LayoutPanelBottomUndock,
  LayoutSidebarLeft,
  LayoutSidebarLeftDock,
  LayoutSidebarLeftFill,
  LayoutSidebarLeftOn,
  LayoutSidebarLeftUndock,
  LayoutSidebarRight,
  LayoutSidebarRightDock,
  LayoutSidebarRightFill,
  LayoutSidebarRightOn,
  LayoutSidebarRightUndock,
  LayoutSplitHorizontal,
  LayoutSplitHorizontalDashed,
  LayoutSplitHorizontalFill,
  LayoutSplitHorizontalRightDock,
  LayoutSplitHorizontalRightUndock,
  LayoutSplitVertical,
  LayoutSplitVerticalFill,
  Leaf,
  Lego,
  Library,
  Lightbulb,
  LightbulbFill,
  LightbulbSparkle,
  LightbulbSparkleFill,
  Lightning,
  LightningFill,
  Link,
  LinkExternal,
  LinkExternalFill,
  ListBullets,
  ListChecks,
  ListOrdered,
  ListTodo,
  ListTodoFill,
  ListTodoSubtask,
  ListX,
  LockLocked,
  LockLockedFill,
  LockUnlocked,
  LockUnlockedFill,
  LogoAi21,
  LogoAmazon,
  LogoAmazonS3,
  LogoAnthropic,
  LogoAsana,
  LogoAwsBedrock,
  LogoAzure,
  LogoAzureDevops,
  LogoCerebras,
  LogoCohere,
  LogoCursor,
  LogoDatabricks,
  LogoDatadog,
  LogoDeepinfra,
  LogoDeepseek,
  LogoFigma,
  LogoFireworks,
  LogoGemini,
  LogoGithub,
  LogoGithubActions,
  LogoGitlab,
  LogoGoogleCloudStorage,
  LogoGrafana,
  LogoGroq,
  LogoJira,
  LogoLinear,
  LogoMarkdown,
  LogoMeta,
  LogoMicrosoft,
  LogoMicrosoftTeams,
  LogoMistral,
  LogoMoonshot,
  LogoNotion,
  LogoNvidia,
  LogoOllama,
  LogoOpenai,
  LogoOpenrouter,
  LogoPerplexity,
  LogoPython,
  LogoQwen,
  LogoSalesforce,
  LogoSambanova,
  LogoSentry,
  LogoSlack,
  LogoTogetherAi,
  LogoVllm,
  LogoVscode,
  LogoX,
  LogoXai,
  LogoZapier,
  LogoZendesk,
  MacMini,
  MagicWand,
  Magnet,
  MagnifyingGlass,
  MagnifyingGlassFuzzy,
  MagnifyingGlassMinus,
  MagnifyingGlassMinusFill,
  MagnifyingGlassPlus,
  MagnifyingGlassPlusFill,
  MagnifyingGlassSlashCircle,
  MagnifyingGlassSparkle,
  Mail,
  MailFill,
  Map,
  MapPin,
  MapPinFill,
  Markdown,
  MaskHappy,
  MasksHappy,
  Mcp,
  Megaphone,
  Mention,
  Menu,
  Merge,
  Mic,
  MicFill,
  Minus,
  MinusCircle,
  MinusCircleFill,
  MinusSmall,
  Mobile,
  MobileFill,
  Moon,
  MoonFill,
  MoonSparkle,
  MoonZ,
  Music,
  MusicFill,
  Mute,
  MuteFill,
  Newspaper,
  Note,
  OneCircle,
  Organization,
  Owl,
  OwlFill,
  Package,
  PackageFill,
  PackageZipper,
  PackageZipperFill,
  PaintRoller,
  Palette,
  PaletteFill,
  Paperclip,
  Paperplane,
  PaperplaneFill,
  Paragraph,
  Pass,
  PassFill,
  Pause,
  PauseCircle,
  PauseCircleFill,
  Paw,
  PenNib,
  PencilSquare,
  Pentagon,
  PentagonFill,
  People3,
  Percent,
  Person,
  PersonChatBubble,
  PersonFill,
  PersonPlus,
  Piano,
  Pilcrow,
  Pin,
  PinFill,
  PinSlash,
  Pipe,
  PipeFill,
  Plan,
  PlanFill,
  Plane,
  Play,
  PlayBug,
  PlayCircle,
  PlayCircleFill,
  PlayFill,
  PlaySlow,
  PlaySuperFast,
  PlaybackLoop,
  PlaysBug,
  Plug,
  PlugFill,
  PlugSlash,
  Plus,
  PlusCircle,
  PlusCircleFill,
  PlusMinus,
  PointerArrow,
  PointerArrowFill,
  Pug,
  PugFill,
  Pulse,
  PuzzlePiece,
  Question,
  QuestionCircle,
  QuestionCircleFill,
  Quote,
  Radar,
  RadioTower,
  RectMagnifyingGlass,
  Regex,
  RemoteControl,
  RemoteControlFill,
  Return,
  Review,
  Robot,
  RobotFill,
  Rocket,
  RockingChair,
  Rss,
  Ruler,
  Satellite,
  Scales,
  Seal,
  SealFill,
  Server,
  Servers,
  ShapesSquareCircle,
  ShapesSquareCircleFill,
  Share,
  Shield,
  ShieldCheck,
  ShieldCheckFill,
  ShieldFill,
  ShieldQuestion,
  ShieldQuestionFill,
  ShieldX,
  ShieldXFill,
  ShoeFast,
  ShoppingBag,
  ShoppingBasket,
  Signal,
  SlashCircle,
  Sliders,
  SlidersFill,
  Smartwatch,
  SmileyHappy,
  SmileyHappyFill,
  SmileyHappySquare,
  SmileyNeutral,
  SmileyNeutralFill,
  SmileyPlus,
  SmileySad,
  SmileySadFill,
  Snowflake,
  SoccerBall,
  SortAscending,
  SortDescending,
  SpeakerHifi,
  Spinner,
  Split,
  Sprint,
  Square,
  SquareDashed,
  SquareDot,
  SquareFill,
  Squares,
  SquaresFill,
  SquaresMinus,
  SquaresMinusFill,
  SquaresPlus,
  SquaresPlusFill,
  SquaresX,
  SquaresXFill,
  Star,
  StarFill,
  StarFull,
  Stop,
  StopCircle,
  StopCircleFill,
  StopFill,
  Stopwatch,
  Storefront,
  Sun,
  SunFill,
  Swatches,
  TShirt,
  Table,
  TableFill,
  Tabs,
  Tag,
  TagFill,
  TagsChevronDown,
  TagsChevronDownFill,
  TagsChevronLeft,
  TagsChevronLeftFill,
  TagsChevronRight,
  TagsChevronRightFill,
  TagsChevronUp,
  TagsChevronUpFill,
  Terminal,
  TerminalRectangle,
  TerminalRectangleFill,
  TextAa,
  TextAb,
  TextB,
  TextC,
  TextD,
  TextItalic,
  TextJ,
  TextR,
  TextS,
  TextStrikethrough,
  TextT,
  TextTSquare,
  TextTSquareFill,
  TextTt,
  TextY,
  ThinkingHigh,
  ThinkingLow,
  ThinkingMedium,
  ThreadsParallel,
  ThreadsSingle,
  ThreeBars,
  ThumbsDown,
  ThumbsDownFill,
  ThumbsUp,
  ThumbsUpFill,
  TrafficCone,
  Trash,
  TrashFill,
  Tray,
  TreasureChest,
  TrendingDown,
  TrendingUp,
  TriangleSmallDown,
  TriangleSmallLeft,
  TriangleSmallRight,
  TriangleSmallUp,
  Twig,
  UnfoldDashed,
  Unmute,
  UnmuteFill,
  Unverified,
  Vault,
  Verified,
  VerifiedFill,
  Versions,
  VersionsFill,
  Vm,
  VmFill,
  Vr,
  VrHeadset,
  VrHeadsetHead,
  Wallet,
  Warning,
  Watch,
  Waveform,
  WholeWord,
  Window,
  WindowFill,
  Windows,
  WindowsFill,
  WrapText,
  Wrench,
  XCircle,
  XCircleFill,
  Yarn,
  YarnFill,
  Zipper,
  ZipperFill,
  ZoomIn,
  ZoomInFill,
  ZoomOut,
  ZoomOutFill,
  Zzz,
  strokeWidthFor
};
