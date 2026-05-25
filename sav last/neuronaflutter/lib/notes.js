├── assets/
│   ├── lottie/
│   │   ├── splash.json
│   │   ├── loading_brain.json
│   │   ├── buzzer_pulse.json
│   │   ├── victory_star.json
│   │   ├── round_transition.json
│   │   ├── podium_winner.json
│   │   └── top5_medals.json
│   ├── sounds/
│   │   ├── buzzer.mp3
│   │   ├── correct.mp3
│   │   ├── wrong.mp3
│   │   └── fanfare.mp3
│   └── icons/
│       └── logo.png




Pour l'adaptivité, il faut travailler avec la longueur et la largeur de l'écran utilisé . On va devoir utilisé ce pakcage : import 'package:flutter_screenutil/flutter_screenutil.dart'; je te propose aussi ces classes : dimens.dart : import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:get/get.dart';

/// Contains the dimensions and padding used
/// all over the application.
abstract class Dimens {
  // ==========================================
  // MÉTHODES SÉCURISÉES POUR OBTENIR LES DIMENSIONS
  // ==========================================

  static double get screenHeight {
    try {
      if (Get.context != null) {
        return MediaQuery.of(Get.context!).size.height;
      }
    } catch (e) {}
    return 926.0; // Fallback
  }

  static double get screenWidth {
    try {
      if (Get.context != null) {
        return MediaQuery.of(Get.context!).size.width;
      }
    } catch (e) {}
    return 428.0; // Fallback
  }

  static double screenWidthXD = 428;
  static double screenHeightXD = 926;

  static double screenPaddingW = 27.w;

  // common widget dim
  static double commonWidgetHeight = 59.h;
  static double commonWidgetWidth = 364.w;

  /// heights
  static double oneH = 1.h;
  static double maxsizeH = 0.9.h;
  static double minsizeH = 0.8.h;
  static double twoH = 2.h;
  static double threeH = 3.h;
  static double fourH = 4.h;
  static double fiveH = 5.h;
  static double sixH = 6.h;
  static double sevenH = 7.h;
  static double eightH = 8.h;
  static double nineH = 9.h;
  static double tenH = 10.h;
  static double elevenH = 11.h;
  static double twelveH = 12.h;
  static double thirteenH = 13.h;
  static double fourTeenH = 14.h;
  static double fifTeenH = 15.h;
  static double sixTeenH = 16.h;
  static double sixteenH = 16.h;
  static double sevenTeenH = 17.h;
  static double eigtheenH = 18.h;
  static double nineTeenH = 19.h;
  static double twentyH = 20.h;
  static double twentyFirstH = 21.h;
  static double twentyTwoH = 22.h;
  static double twentyThirdH = 23.h;
  static double twentyFourH = 24.h;
  static double twentyFiveH = 25.h;
  static double twentySixH = 26.h;
  static double twentySevenH = 27.h;
  static double twentyEightH = 28.h;
  static double twentyNineH = 29.h;
  static double thirtyH = 30.h;
  static double bootomSheetLGH = 710.h;

  /// widths
  static double oneW = 1.w;
  static double twoW = 2.w;
  static double threeW = 3.w;
  static double fourW = 4.w;
  static double fiveW = 5.w;
  static double sixW = 6.w;
  static double sevenW = 7.w;
  static double eightW = 8.w;
  static double nineW = 9.w;
  static double tenW = 10.w;
  static double elevenW = 11.w;
  static double twelveW = 12.w;
  static double thirteenW = 13.w;
  static double fourTeenW = 14.w;
  static double fifTeenW = 15.w;
  static double sixTeenW = 16.w;
  static double sevenTeenW = 17.w;
  static double eigtheenW = 18.w;
  static double nineTeenW = 19.w;
  static double twentyW = 20.w;
  static double twentyFirstW = 21.w;
  static double twentyTwoW = 22.w;
  static double twentyThirdW = 23.w;
  static double twentyFourW = 24.w;
  static double twentyFiveW = 25.w;
  static double twentySixW = 26.w;
  static double twentySevenW = 27.w;
  static double twentyEightW = 28.w;
  static double twentyNineW = 29.w;
  static double thirtyW = 30.w;
  static double SpaceicoBottomnavBar = 54.5.w;

  // -----measure for sp and radius only
  static double zero = 0.r;
  static double one = 1.r;
  static double two = 2.r;
  static double three = 3.r;
  static double four = 4.r;
  static double five = 5.r;
  static double six = 6.r;
  static double seven = 7.r;
  static double eight = 8.r;
  static double nine = 9.r;
  static double ten = 10.r;
  static double eleven = 11.r;
  static double twelve = 12.r;
  static double thirteen = 13.r;
  static double fourteen = 14.r;
  static double fifTeen = 15.r;
  static double sixTeen = 16.r;
  static double sevenTeen = 17.r;
  static double eighteen = 18.r;
  static double nineteen = 19.r;
  static double twenty = 20.r;
  static double twentyFirst = 21.r;
  static double twentyTwo = 22.r;
  static double twentyThree = 23.r;
  static double twentyFour = 24.r;
  static double twentyFive = 25.r;
  static double twentySix = 26.r;
  static double twentySeven = 27.r;
  static double twentyEight = 28.r;
  static double thirtySix = 36.r;
  static double thirtySeven = 37.r;
  static double sixty = 60.r;
  static double fifty = 50.r;
  static double thirtyNine = 39.r;
  static double thirty = 30.r;
  static double eighty = 80.r;
  static double pointFive = 0.5.r;
  static double sixtyFour = 64.r;
  static double thirtyTwo = 32.r;
  static double thirtyFive = 35.r;
  static double seventy = 70.r;
  static double fourty = 40.r;
  static double fourtyEight = 48.r;
  static double thirtyFour = 34.r;
  static double ninetyEight = 98.r;
  static double ninetyFive = 95.r;
  static double fiftyFive = 55.r;
  static double fiftyFour = 54.r;
  static double fiftySix = 56.r;
  static double hundred = 100.r;
  static double oneHundredFifty = 150.r;
  static double oneHundredTwenty = 120.r;
  static double seventyEight = 78.r;

  static EdgeInsets edgeInsets16 = EdgeInsets.all(sixTeen);

  // SizedBoxes
  static SizedBox boxHeight2 = SizedBox(height: twoH);
  static SizedBox boxHeight4 = SizedBox(height: fourH);
  static SizedBox boxHeight8 = SizedBox(height: eightH);
  static SizedBox boxHeight10 = SizedBox(height: tenH);
  static SizedBox boxHeight12 = SizedBox(height: twelveH);
  static SizedBox boxHeight16 = SizedBox(height: sixTeenH);
  static SizedBox boxHeight20 = SizedBox(height: twentyH);

  static SizedBox boxWidth2 = SizedBox(width: twoW);
  static SizedBox boxWidth4 = SizedBox(width: fourW);
  static SizedBox boxWidth8 = SizedBox(width: eightW);
  static SizedBox boxWidth10 = SizedBox(width: tenW);
  static SizedBox boxWidth12 = SizedBox(width: twelveW);
  static SizedBox boxWidth16 = SizedBox(width: sixTeenW);
  static SizedBox boxWidth20 = SizedBox(width: twentyW);
  static SizedBox boxWidth24 = SizedBox(width: twentyFourW);
  static SizedBox boxWidth32 = SizedBox(width: thirtyTwo);
  static SizedBox boxWidth40 = SizedBox(width: fourty);
  static SizedBox boxWidth60 = SizedBox(width: sixty);
  static SizedBox boxHeight60 = SizedBox(height: sixty);
  static SizedBox boxWidth80 = SizedBox(width: eighty);
  static SizedBox boxHeight80 = SizedBox(height: eighty);
  static SizedBox shrinkBox = const SizedBox.shrink();

  static Divider divider = const Divider(height: 0.0, thickness: 0.4);
  static Divider dividerWithHeight = const Divider(thickness: 0.5);

  // EdgeInsets
  static EdgeInsets edgeInsets4_0 = EdgeInsets.symmetric(vertical: four, horizontal: zero);
  static EdgeInsets edgeInsets4_8 = EdgeInsets.symmetric(vertical: four, horizontal: eight);
  static EdgeInsets edgeInsets0_4 = EdgeInsets.symmetric(vertical: zero, horizontal: four);
  static EdgeInsets edgeInsets0_8 = EdgeInsets.symmetric(vertical: zero, horizontal: eight);
  static EdgeInsets edgeInsets8_0 = EdgeInsets.symmetric(vertical: eight, horizontal: zero);
  static EdgeInsets edgeInsets4 = EdgeInsets.all(fourH);
  static EdgeInsets edgeInsets8 = EdgeInsets.all(eightH);
  static EdgeInsets edgeInsets10 = EdgeInsets.all(tenH);
  static EdgeInsets edgeInsets12 = EdgeInsets.all(twelveH);
  static EdgeInsets edgeInsets20 = EdgeInsets.all(twentyH);
  static EdgeInsets edgeInsetsOnlyTop2 = EdgeInsets.only(top: twoH);
  static EdgeInsets edgeInsetsOnlyTop4 = EdgeInsets.only(top: fourH);
  static EdgeInsets edgeInsetsOnlyTop8 = EdgeInsets.only(top: eightH);
  static EdgeInsets edgeInsetsOnlyTop16 = EdgeInsets.only(top: sixTeenH);
  static EdgeInsets edgeInsets0 = EdgeInsets.zero;
  static EdgeInsets edgeInsets12_0 = EdgeInsets.symmetric(vertical: twelveH, horizontal: zero);
  static EdgeInsets edgeInsets0_12 = EdgeInsets.symmetric(vertical: zero, horizontal: twelveW);
  static EdgeInsets edgeInsets16_0 = EdgeInsets.symmetric(vertical: sixTeenH, horizontal: zero);
  static EdgeInsets edgeInsets0_16 = EdgeInsets.symmetric(vertical: zero, horizontal: sixTeenW);
  static EdgeInsets edgeInsets8_16 = EdgeInsets.symmetric(vertical: eightH, horizontal: sixTeenW);
  static EdgeInsets edgeInsets6_12 = EdgeInsets.symmetric(vertical: sixH, horizontal: twelveW);
  static EdgeInsets edgeInsets2_0 = EdgeInsets.symmetric(vertical: two, horizontal: zero);
  static EdgeInsets edgeInsets0_2 = EdgeInsets.symmetric(vertical: zero, horizontal: two);
} . app_styles.dart : import 'package:flutter/material.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import '../utils/dimens.dart';
import '../values/color_values.dart';

class AppStyles {
  // ==========================================
  // CONSTANTES DE BASE
  // ==========================================
  static String get defaultFontFamily => 'Power Grotesk';
  static String get regularFontFamily => 'Power Grotesk Reg';
  static String get boldFontFamily => 'Power Grotesk Bold';
  static double get defaultHeight => 1.25;
  static double get gameLineHeight => 1.3;

  // ==========================================
  // STYLES EXISTANTS (gardés tels quels)
  // ==========================================
  static TextStyle style16RegularHint = TextStyle(
    fontFamily: regularFontFamily,
    fontSize: Dimens.sixTeen,
    color: ColorValues.txtFieldHintColor,
    height: defaultHeight,
  );

  static TextStyle style16RegularTxt = TextStyle(
    fontFamily: regularFontFamily,
    fontSize: Dimens.sixTeen,
    color: ColorValues.txtFieldTxtColor,
    height: defaultHeight,
  );

  static TextStyle style10NormalGrey = TextStyle(
    fontSize: Dimens.tenH,
    fontWeight: FontWeight.w400,
    fontFamily: regularFontFamily,
    height: defaultHeight,
  );

  static TextStyle style12NormalGrey = TextStyle(
    fontSize: Dimens.twelveH,
    fontWeight: FontWeight.w400,
    fontFamily: regularFontFamily,
    height: defaultHeight,
  );

  static TextStyle style14NormalGrey = TextStyle(
    fontSize: Dimens.fourTeenH,
    fontWeight: FontWeight.w400,
    fontFamily: regularFontFamily,
    height: defaultHeight,
  );

  static TextStyle style12Normal = TextStyle(
    fontSize: Dimens.twelve,
    fontWeight: FontWeight.w400,
    fontFamily: defaultFontFamily,
    height: defaultHeight,
  );

  static TextStyle style12NormalWhite = TextStyle(
    fontSize: Dimens.twelve,
    fontWeight: FontWeight.w600,
    fontFamily: defaultFontFamily,
    color: ColorValues.txtFieldTxtColor,
    height: defaultHeight,
  );

  static TextStyle style12Normalgrey = TextStyle(
    fontSize: Dimens.twelve,
    fontWeight: FontWeight.w600,
    fontFamily: defaultFontFamily,
    color: ColorValues.greyTxtInfoColor,
    height: defaultHeight,
  );

  static TextStyle style14Normalgrey = TextStyle(
    fontSize: Dimens.fourteen,
    fontWeight: FontWeight.w600,
    fontFamily: defaultFontFamily,
    color: ColorValues.greyTxtInfoColor,
    height: defaultHeight,
  );

  static TextStyle style12Bold = TextStyle(
    fontSize: Dimens.twelve,
    fontWeight: FontWeight.w700,
    fontFamily: defaultFontFamily,
    height: defaultHeight,
  );

  static TextStyle style13Normal = TextStyle(
    fontSize: 13.r,
    fontWeight: FontWeight.w400,
    fontFamily: defaultFontFamily,
    height: defaultHeight,
  );

  static TextStyle style13Bold = TextStyle(
    fontSize: 13.r,
    fontWeight: FontWeight.w700,
    fontFamily: defaultFontFamily,
    height: defaultHeight,
  );

  static TextStyle style14Normal = TextStyle(
    fontSize: 14.r,
    fontWeight: FontWeight.w400,
    fontFamily: defaultFontFamily,
    height: defaultHeight,
  );

  static TextStyle style14NormalFFFF = TextStyle(
    fontSize: 14.r,
    fontWeight: FontWeight.w400,
    fontFamily: defaultFontFamily,
    color: ColorValues.whiteColor,
    height: defaultHeight,
  );

  static TextStyle style14NormalWhite = TextStyle(
    fontSize: Dimens.fourTeenH,
    fontWeight: FontWeight.w400,
    fontFamily: defaultFontFamily,
    color: ColorValues.darkSubtitleTextColor,
    height: defaultHeight,
  );

  static TextStyle style14NormalgreyLight = TextStyle(
    fontSize: Dimens.fourTeenH,
    fontWeight: FontWeight.w500,
    fontFamily: defaultFontFamily,
    color: ColorValues.darkBodyTextColor,
    height: defaultHeight,
  );

  static TextStyle style14NormalWhiteColor = TextStyle(
    fontSize: Dimens.fourTeenH,
    fontWeight: FontWeight.w400,
    fontFamily: defaultFontFamily,
    color: ColorValues.whiteColor,
    height: defaultHeight,
  );

  static TextStyle style14RegularGrey = TextStyle(
    fontSize: Dimens.fourTeenH,
    fontWeight: FontWeight.w400,
    fontFamily: defaultFontFamily,
    color: ColorValues.darkSubtitleTextColor,
    height: defaultHeight,
  );

  static TextStyle style14RegularBlack = TextStyle(
    fontSize: Dimens.fourTeenH,
    fontWeight: FontWeight.w400,
    fontFamily: defaultFontFamily,
    color: ColorValues.blackColor,
    height: defaultHeight,
  );

  static TextStyle style12RegularGrey = TextStyle(
    fontSize: Dimens.twelveH,
    fontWeight: FontWeight.w400,
    fontFamily: defaultFontFamily,
    color: ColorValues.darkSubtitleTextColor,
    height: defaultHeight,
  );

  static TextStyle style12RegularGrey2 = TextStyle(
    fontSize: Dimens.twelveH,
    fontWeight: FontWeight.w400,
    fontFamily: defaultFontFamily,
    color: ColorValues.darkSubtitleTextColor2,
    height: defaultHeight,
  );

  static TextStyle style12RegularGrey3 = TextStyle(
    fontSize: Dimens.twelveH,
    fontWeight: FontWeight.w400,
    fontFamily: defaultFontFamily,
    color: ColorValues.greyTxtInfoColor,
    height: defaultHeight,
  );

  static TextStyle style12RegularYellow = TextStyle(
    fontSize: Dimens.twelveH,
    fontWeight: FontWeight.w400,
    fontFamily: defaultFontFamily,
    color: ColorValues.btnBgColorYellow,
    height: defaultHeight,
  );

  static TextStyle style14BoldPower = TextStyle(
    fontSize: Dimens.fourTeenH,
    fontWeight: FontWeight.w700,
    fontFamily: defaultFontFamily,
    color: ColorValues.txtFieldTxtColor,
    height: defaultHeight,
  );

  static TextStyle style14MediumPower = TextStyle(
    fontSize: Dimens.fourTeenH,
    fontWeight: FontWeight.w600,
    fontFamily: defaultFontFamily,
    color: ColorValues.txtFieldTxtColor,
    height: defaultHeight,
  );

  static TextStyle style14NormalWhitily = TextStyle(
    fontSize: Dimens.fourTeenH,
    fontWeight: FontWeight.w400,
    fontFamily: defaultFontFamily,
    color: ColorValues.txtFieldTxtColor,
    shadows: [
      Shadow(color: Color(0xff000029), offset: Offset(0, 3), blurRadius: 6)
    ],
    height: defaultHeight,
  );

  static TextStyle style16NormalWhitily = TextStyle(
    fontSize: 16.r,
    fontWeight: FontWeight.w400,
    fontFamily: defaultFontFamily,
    color: ColorValues.txtFieldTxtColor,
    shadows: [
      Shadow(color: Color(0xff000029), offset: Offset(0, 3), blurRadius: 6)
    ],
    height: defaultHeight,
  );

  static TextStyle style12NormalWhitily = TextStyle(
    fontSize: Dimens.twelve,
    fontWeight: FontWeight.w400,
    fontFamily: defaultFontFamily,
    color: Color(0xffB1B1B1),
    shadows: [
      Shadow(color: Color(0xff000029), offset: Offset(0, 3), blurRadius: 6)
    ],
    height: defaultHeight,
  );

  static TextStyle style12BoldWhitily = TextStyle(
    fontSize: Dimens.twelveH,
    fontWeight: FontWeight.w700,
    fontFamily: defaultFontFamily,
    color: ColorValues.txtFieldTxtColor,
    shadows: [
      Shadow(color: Color(0xff000029), offset: Offset(0, 3), blurRadius: 6)
    ],
    height: defaultHeight,
  );

  static TextStyle styleGeneral(ftz, ftw, c) => TextStyle(
    fontSize: ftz,
    fontWeight: ftw,
    fontFamily: defaultFontFamily,
    color: c,
    height: defaultHeight,
  );

  static TextStyle styleGeneralWhitily(ftz, ftw, c) => TextStyle(
    fontSize: ftz,
    fontWeight: ftw,
    fontFamily: defaultFontFamily,
    color: c,
    shadows: [
      Shadow(color: Color(0xff000029), offset: Offset(0, 3), blurRadius: 6)
    ],
    height: defaultHeight,
  );

  static TextStyle style10NormalWhite = TextStyle(
    fontSize: Dimens.ten,
    fontWeight: FontWeight.w400,
    fontFamily: defaultFontFamily,
    color: ColorValues.darkSubtitleTextColor,
    height: defaultHeight,
  );

  static TextStyle style14Bold = TextStyle(
    fontSize: Dimens.fourteen,
    fontWeight: FontWeight.w700,
    fontFamily: defaultFontFamily,
    height: defaultHeight,
  );

  static TextStyle style15Normal = TextStyle(
    fontSize: 15.r,
    fontWeight: FontWeight.w400,
    fontFamily: defaultFontFamily,
    height: defaultHeight,
  );

  static TextStyle style15Bold = TextStyle(
    fontSize: 15.r,
    fontWeight: FontWeight.w700,
    fontFamily: defaultFontFamily,
    height: defaultHeight,
  );

  static TextStyle style16Normal = TextStyle(
    fontSize: Dimens.sixTeen,
    fontWeight: FontWeight.w400,
    fontFamily: defaultFontFamily,
    height: defaultHeight,
  );

  static TextStyle style16NormalWhite = TextStyle(
    fontSize: Dimens.sixTeen,
    fontWeight: FontWeight.w400,
    fontFamily: regularFontFamily,
    color: Color(0xffFEFEFE),
    height: defaultHeight,
  );

  static TextStyle style24NormalWhite = TextStyle(
    fontSize: Dimens.twenty,
    fontWeight: FontWeight.w500,
    fontFamily: regularFontFamily,
    color: Color(0xffFEFEFE),
    height: defaultHeight,
  );

  static TextStyle style16MediumWhite = TextStyle(
    fontSize: Dimens.sixTeen,
    fontWeight: FontWeight.w600,
    fontFamily: defaultFontFamily,
    color: Color(0xffFFFFFF),
    height: defaultHeight,
  );

  static TextStyle style16NormalWhiteEllipsis = TextStyle(
    fontSize: Dimens.sixTeen,
    fontWeight: FontWeight.w400,
    fontFamily: regularFontFamily,
    color: Color(0xffFEFEFE),
    overflow: TextOverflow.ellipsis,
    height: defaultHeight,
  );

  static TextStyle style16NormalGrey = TextStyle(
    fontSize: Dimens.sixTeen,
    fontWeight: FontWeight.w400,
    fontFamily: regularFontFamily,
    color: ColorValues.greyTxtInfoColor,
    height: defaultHeight,
  );

  static TextStyle style22NormalGrey = TextStyle(
    fontSize: Dimens.twentyTwo,
    fontWeight: FontWeight.w400,
    fontFamily: regularFontFamily,
    color: ColorValues.greyTxtInfoColor,
    height: defaultHeight,
  );

  static TextStyle style16NormalBlack = TextStyle(
    fontSize: Dimens.sixTeen,
    fontWeight: FontWeight.w400,
    fontFamily: regularFontFamily,
    color: ColorValues.bottomNavBgColor,
    height: defaultHeight,
  );

  static TextStyle style16Bold = TextStyle(
    fontSize: Dimens.sixTeen,
    fontWeight: FontWeight.w700,
    fontFamily: defaultFontFamily,
    height: defaultHeight,
  );

  static TextStyle style18Normal = TextStyle(
    fontSize: Dimens.eighteen,
    fontWeight: FontWeight.w400,
    fontFamily: defaultFontFamily,
    height: defaultHeight,
  );

  static TextStyle style18Bold = TextStyle(
    fontSize: Dimens.eighteen,
    fontWeight: FontWeight.w700,
    fontFamily: defaultFontFamily,
    height: defaultHeight,
  );

  static TextStyle style18BoldWhite = TextStyle(
    fontSize: Dimens.eighteen,
    fontWeight: FontWeight.w700,
    fontFamily: defaultFontFamily,
    color: Colors.white,
    height: defaultHeight,
  );

  static TextStyle style20Normal = TextStyle(
    fontSize: 20.r,
    fontWeight: FontWeight.w400,
    fontFamily: defaultFontFamily,
    height: defaultHeight,
  );

  static TextStyle style20Bold = TextStyle(
    fontSize: 20.r,
    fontWeight: FontWeight.w700,
    fontFamily: defaultFontFamily,
    height: defaultHeight,
  );

  static TextStyle style24Normal = TextStyle(
    fontSize: 24.r,
    fontWeight: FontWeight.w400,
    fontFamily: defaultFontFamily,
    height: defaultHeight,
  );

  static TextStyle style24Bold = TextStyle(
    fontSize: 24.r,
    fontWeight: FontWeight.w700,
    fontFamily: defaultFontFamily,
    height: defaultHeight,
  );

  static TextStyle style28Normal = TextStyle(
    fontSize: 28.r,
    fontWeight: FontWeight.w400,
    fontFamily: defaultFontFamily,
    height: defaultHeight,
  );

  static TextStyle style28Bold = TextStyle(
    fontSize: 28.r,
    fontWeight: FontWeight.w700,
    fontFamily: defaultFontFamily,
    height: defaultHeight,
  );

  static TextStyle style32Normal = TextStyle(
    fontSize: 32.r,
    fontWeight: FontWeight.w400,
    fontFamily: defaultFontFamily,
    height: defaultHeight,
  );

  static TextStyle style32Bold = TextStyle(
    fontSize: 32.r,
    fontWeight: FontWeight.w700,
    fontFamily: defaultFontFamily,
    height: defaultHeight,
  );

  static TextStyle style40Normal = TextStyle(
    fontSize: 40.r,
    fontWeight: FontWeight.w400,
    fontFamily: defaultFontFamily,
    height: defaultHeight,
  );

  static TextStyle style40Bold = TextStyle(
    fontSize: 40.r,
    fontWeight: FontWeight.w700,
    fontFamily: defaultFontFamily,
    height: defaultHeight,
  );

  // ==========================================
  // STYLES SPÉCIFIQUES POUR NEURONA ARENA (JEU)
  // ==========================================

  static TextStyle gameTimer = TextStyle(
    fontSize: Dimens.fifty,
    fontWeight: FontWeight.w800,
    fontFamily: boldFontFamily,
    color: ColorValues.gameTimer,
    letterSpacing: 2,
    height: gameLineHeight,
    shadows: const [Shadow(color: Colors.black26, blurRadius: 4, offset: Offset(0, 2))],
  );

  static TextStyle gameQuestion = TextStyle(
    fontSize: Dimens.twentyFive,
    fontWeight: FontWeight.w800,
    fontFamily: boldFontFamily,
    color: ColorValues.whiteColor,
    height: gameLineHeight,
    shadows: const [Shadow(color: Colors.black38, blurRadius: 6, offset: Offset(0, 2))],
  );

  static TextStyle gameAnswer = TextStyle(
    fontSize: Dimens.eighteen,
    fontWeight: FontWeight.w600,
    fontFamily: defaultFontFamily,
    color: ColorValues.whiteColor,
    height: gameLineHeight,
  );

  static TextStyle gameScore = TextStyle(
    fontSize: Dimens.thirtySix,
    fontWeight: FontWeight.w800,
    fontFamily: boldFontFamily,
    color: ColorValues.gameSecondary,
    letterSpacing: 1,
    height: gameLineHeight,
    shadows: const [Shadow(color: Colors.black38, blurRadius: 8, offset: Offset(0, 2))],
  );

  static TextStyle gamePlayerName = TextStyle(
    fontSize: Dimens.sixTeen,
    fontWeight: FontWeight.w700,
    fontFamily: defaultFontFamily,
    color: ColorValues.whiteColor,
    height: gameLineHeight,
  );

  static TextStyle gameRoundTitle = TextStyle(
    fontSize: Dimens.twentyTwo,
    fontWeight: FontWeight.w800,
    fontFamily: boldFontFamily,
    color: ColorValues.gamePrimary,
    letterSpacing: 2,
    height: gameLineHeight,
  );


} . app_icons.dart : import 'package:flutter/material.dart';

class AppIcons {
  static const IconData neuroBot = Icons.smart_toy;   // ou Icons.robot_2 (si disponible)
  static const IconData theme = Icons.brightness_6;
  static const IconData language = Icons.language;
  static const IconData save = Icons.save;
  static const IconData delete = Icons.delete;
  static const IconData edit = Icons.edit;
  static const IconData add = Icons.add;
  static const IconData filter = Icons.filter_list;
  static const IconData refresh = Icons.refresh;
  static const IconData logout = Icons.logout;
  static const IconData dashboard = Icons.dashboard;
  static const IconData quiz = Icons.quiz;
  static const IconData category = Icons.category;
  static const IconData share = Icons.share;
  static const IconData settings = Icons.settings;
} . app_colors.dart : import 'package:flutter/material.dart';

class AppColors {
  // ==========================================
  // PRIMARY - Bleu électrique / Néon
  // ==========================================
  static const Color primary = Color(0xFF00D2FF);
  static const Color primaryDark = Color(0xFF0099CC);
  static const Color primaryLight = Color(0xFF66E0FF);

  // ==========================================
  // SECONDARY - Or / Jaune
  // ==========================================
  static const Color secondary = Color(0xFFFFD700);
  static const Color secondaryDark = Color(0xFFCCAA00);
  static const Color secondaryLight = Color(0xFFFFE44D);

  // ==========================================
  // ACCENT - Violet
  // ==========================================
  static const Color accent = Color(0xFF7C3AED);
  static const Color accentDark = Color(0xFF5B21B6);
  static const Color accentLight = Color(0xFFA78BFA);

  // ==========================================
  // GAME - Rouge / Vert
  // ==========================================
  static const Color correct = Color(0xFF22C55E);
  static const Color wrong = Color(0xFFEF4444);
  static const Color buzzer = Color(0xFFF97316);
  static const Color timer = Color(0xFF06B6D4);

  // ==========================================
  // TEXT - Light Mode
  // ==========================================
  static const Color textPrimaryLight = Color(0xFF1F2937);
  static const Color textSecondaryLight = Color(0xFF4B5563);
  static const Color textHintLight = Color(0xFF9CA3AF);
  static const Color textInverseLight = Color(0xFFF9FAFB);

  // ==========================================
  // TEXT - Dark Mode
  // ==========================================
  static const Color textPrimaryDark = Color(0xFFF3F4F6);
  static const Color textSecondaryDark = Color(0xFFD1D5DB);
  static const Color textHintDark = Color(0xFF6B7280);
  static const Color textInverseDark = Color(0xFF111827);

  // ==========================================
  // BACKGROUND
  // ==========================================
  static const Color backgroundLight = Color(0xFFF8FAFC);
  static const Color surfaceLight = Color(0xFFFFFFFF);
  static const Color cardLight = Color(0xFFFFFFFF);

  static const Color backgroundDark = Color(0xFF0F172A);
  static const Color surfaceDark = Color(0xFF1E293B);
  static const Color cardDark = Color(0xFF1E293B);

  // ==========================================
  // BORDERS & DIVIDERS
  // ==========================================
  static const Color borderLight = Color(0xFFE2E8F0);
  static const Color dividerLight = Color(0xFFF1F5F9);

  static const Color borderDark = Color(0xFF334155);
  static const Color dividerDark = Color(0xFF1E293B);

  // ==========================================
  // STATUS
  // ==========================================
  static const Color success = Color(0xFF22C55E);
  static const Color warning = Color(0xFFF59E0B);
  static const Color error = Color(0xFFEF4444);
  static const Color info = Color(0xFF3B82F6);

  // ==========================================
  // GRADIENTS (CORRIGÉS)
  // ==========================================

  // LinearGradients
  static const LinearGradient primaryGradient = LinearGradient(
    begin: Alignment.topLeft,
    end: Alignment.bottomRight,
    colors: [primary, accent],
  );

  static const LinearGradient gameHeaderGradient = LinearGradient(
    begin: Alignment.topCenter,
    end: Alignment.bottomCenter,
    colors: [Color(0xFF1E1B4B), Color(0xFF0F172A)],
  );

  static const LinearGradient podiumGradient = LinearGradient(
    begin: Alignment.topCenter,
    end: Alignment.bottomCenter,
    colors: [secondary, secondaryDark],
  );

  // RadialGradients
  static const RadialGradient buzzerGradient = RadialGradient(
    center: Alignment.center,
    colors: [buzzer, Color(0xFFEA580C)],
    radius: 0.8,
  );

  // ==========================================
  // SHADOWS
  // ==========================================
  static List<BoxShadow> shadowSmall = [
    BoxShadow(
      color: Colors.black.withOpacity(0.05),
      blurRadius: 4,
      offset: const Offset(0, 2),
    ),
  ];

  static List<BoxShadow> shadowMedium = [
    BoxShadow(
      color: Colors.black.withOpacity(0.08),
      blurRadius: 8,
      offset: const Offset(0, 4),
    ),
  ];

  static List<BoxShadow> shadowLarge = [
    BoxShadow(
      color: Colors.black.withOpacity(0.12),
      blurRadius: 16,
      offset: const Offset(0, 8),
    ),
  ];

  static List<BoxShadow> glowPrimary = [
    BoxShadow(
      color: primary.withOpacity(0.4),
      blurRadius: 20,
      spreadRadius: 2,
    ),
  ];

  static List<BoxShadow> glowSecondary = [
    BoxShadow(
      color: secondary.withOpacity(0.4),
      blurRadius: 20,
      spreadRadius: 2,
    ),
  ];
} . Voici les fonts personnalisés de l'appli :   fonts:
    - family: Power Grotesk
      fonts:
        - asset: assets/fonts/PowerGrotesk-Regular.ttf
        - asset: assets/fonts/PowerGrotesk-Black.ttf
        - asset: assets/fonts/PowerGrotesk-BlackItalic.ttf
        - asset: assets/fonts/PowerGrotesk-Bold.ttf
        - asset: assets/fonts/PowerGrotesk-BoldItalic.ttf
        - asset: assets/fonts/PowerGrotesk-Heavy.ttf
        - asset: assets/fonts/PowerGrotesk-HeavyItalic.ttf
        - asset: assets/fonts/PowerGrotesk-Light.ttf
        - asset: assets/fonts/PowerGrotesk-LightItalic.ttf
        - asset: assets/fonts/PowerGrotesk-Medium.ttf
        - asset: assets/fonts/PowerGrotesk-MediumItalic.ttf
        - asset: assets/fonts/PowerGrotesk-Regular.ttf
        - asset: assets/fonts/PowerGrotesk-UltraBold.ttf
        - asset: assets/fonts/PowerGrotesk-UltraBoldItalic.ttf
        - asset: assets/fonts/PowerGrotesk-UltraLight.ttf
        - asset: assets/fonts/PowerGrotesk-UltraLightItalic.ttf


    - family: Power Grotesk Reg
      fonts:
        - asset: assets/fonts/PowerGrotesk-Regular.ttf

    - family: Power Grotesk Bold
      fonts:
        - asset: assets/fonts/PowerGrotesk-Bold.ttf


update  DashboardScreen UI to langage config :


Mettre ceci sous forme de tableaux button buzzer et led correspondante : // Brochage
#define BUZZER_P1 16
#define BUZZER_P2 17
#define BUZZER_P3 18
#define BUZZER_P4 19

#define LED_P1 4
#define LED_P2 5
#define LED_P3 12
#define LED_P4 2  . Et donne moi le code de base esp32.


Remarque : wifi_iot nécessite des permissions sur Android (déjà configurées pour l’accès WiFi).
Pour iOS, il faut ajouter les autorisations dans Info.plist.


$ php -S 192.168.100.34:8000 -t public
































Je veux créer un business rentable ; c'est à dire une application de soutien scolaire, primaire ,collège, lycée, université , enseignement professionnel , apprentissage de métier . Technologies:Backend laravel api ; admin panel pour professeur , répétiteur , formateur, coaching en responsive flutter mobile et web. Il faut avoir un superadmin . Le frontend sera aussi en responsive flutter mobile et web . La technologie webrtc sera utilisée pour live video entre enseignant- et enseigné .Nous aurons un whiteboard . Nous aurons un système de chat , un sysytème de calendrier et un système de gestion de tâche . Seul l'enseignant peut créer des tâches pour l'apprenant . La technologie webrtc sera presque un clone de zoom . Toues les interfaces doivent pouvoir réagir au changement de langues . Multilangue : fr,en,es,de.(4). Tu decouperas le développement de cette applicationen 30 étapes . Avant de commencer le développement faire moi des suggestions de rajout de fonctionnalités pour rendre cette appliquation unique et par dessus tout très rentable . Car nous avons constaté que la diaspora africaine en europe n'a pas souvent les moyens pour prendre des répétiteurs à leurs enfants . Nous voulons doc créer une platforme qui permettra aux familles en europe de trouver une main d'oeuvre béninoise , togolaise , ivoirien de professeur et coach , moins cher pour l'évolution de leurs enfants . Nous allons intégrer des systemes de paiement visa , paypal , mobile money pour les familles en afrique qui voudrais bien payer et faire profiter leurs enfants à distance. Tu mettras en place tout le systeme de commissions qui me reviendra pour quand les parents vont payer aux enseignants je puisse recevoir ma commission en tant que créateur de ce business . Dis moi comment faire pour rentabiliser , comment empêcher les enseignants de contourner notre platforme et voler les apprenants qui ce seront inscrits.Trace toute la chaine de rentabilité , le processus de déploiement marketing et communication ; un system automatisé de gestion efficace pour l'application soit bien rentable et très rentable. fournir les schémas de base de données et préparer un cahier des charges technique chiffré. Les parents auront la possibilité d'enregistrer les les videos sur leur propre ordinateur à volonté.Du côté de flutter on va plutot utiliser le state management getX. Il faudra gérer les traductions langues en meme temps que tu codes les interfaces . Il faut appliquer au fure et à mesure . Il faut gérer aussi la responsivité , l'adaptativté en même temps . Tu pourras utiliser flutter_screenutil: ^5.9.0 ou faire un classe dédiée . Nou aurons le theme dark et light.