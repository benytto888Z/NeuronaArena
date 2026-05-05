import 'package:dio/dio.dart';
import 'package:get/get.dart' hide MultipartFile, FormData;
import '../../core/services/storage_service.dart';
import '../models/quiz_model.dart';
import '../models/question_model.dart';
import '../models/category_model.dart';

class ApiService extends GetxService {
  late Dio _dio;
  final String baseUrl = 'http://192.168.100.34:8000/api';

  @override
  void onInit() {
    super.onInit();
    _dio = Dio(
      BaseOptions(
        baseUrl: baseUrl,
        connectTimeout: const Duration(seconds: 30),
        receiveTimeout: const Duration(seconds: 30),
        headers: {'Content-Type': 'application/json'},
      ),
    );

    _dio.interceptors.add(
      InterceptorsWrapper(
        onRequest: (options, handler) {
          final token = Get.find<StorageService>().token;
          if (token != null && token.isNotEmpty) {
            options.headers['Authorization'] = 'Bearer $token';
          }
          return handler.next(options);
        },
        onError: (error, handler) {
          if (error.response?.statusCode == 401) {
            Get.find<StorageService>().clearAuth();
            Get.offAllNamed('/login');
          }
          return handler.next(error);
        },
      ),
    );
  }

  // ==========================================
  // AUTHENTIFICATION
  // ==========================================

  Future<Map<String, dynamic>> register(
    String name,
    String email,
    String password,
  ) async {
    try {
      final response = await _dio.post(
        '/register',
        data: {
          'name': name,
          'email': email,
          'password': password,
          'password_confirmation': password,
        },
      );
      return response.data;
    } on DioException catch (e) {
      if (e.response?.statusCode == 422) {
        final errors = e.response?.data['errors'] ?? {};
        final message = errors.values.first.first ?? 'Erreur de validation';

        throw Exception(message);
      }
      throw Exception('Erreur de connexion au serveur');
      /*print('\npoloata');
      print(Exception(e).toString());
      throw Exception(e);*/
    }
  }

  Future<Map<String, dynamic>> login(String email, String password) async {
    final response = await _dio.post(
      '/login',
      data: {'email': email, 'password': password},
    );
    return response.data;
  }

  Future<void> logout() async {
    await _dio.post('/logout');
  }

  Future<Map<String, dynamic>> getMe() async {
    final response = await _dio.get('/me');
    return response.data;
  }

  // ==========================================
  // CATÉGORIES
  // ==========================================
  Future<List<CategoryModel>> getCategories() async {
    final response = await _dio.get('/categories');
    final List data = response.data['data'];
    return data.map((j) => CategoryModel.fromJson(j)).toList();
  }

  Future<CategoryModel> createCategory(
    String name,
    String? description,
    String? icon,
    String? color,
  ) async {
    final response = await _dio.post(
      '/categories',
      data: {
        'name': name,
        'description': description,
        'icon': icon,
        'color': color,
      },
    );
    return CategoryModel.fromJson(response.data['data']);
  }

  Future<CategoryModel> updateCategory(
    int id,
    String name,
    String? description,
    String? icon,
    String? color,
    bool isActive,
  ) async {
    final response = await _dio.put(
      '/categories/$id',
      data: {
        'name': name,
        'description': description,
        'icon': icon,
        'color': color,
        'is_active': isActive,
      },
    );
    return CategoryModel.fromJson(response.data['data']);
  }

  Future<void> deleteCategory(int id) async {
    await _dio.delete('/categories/$id');
  }

  // ==========================================
  // SOUS-CATÉGORIES
  // ==========================================
  Future<SubCategoryModel> createSubCategory(
    int categoryId,
    String name,
    String? description,
  ) async {
    final response = await _dio.post(
      '/sub-categories',
      data: {
        'category_id': categoryId,
        'name': name,
        'description': description,
      },
    );
    return SubCategoryModel.fromJson(response.data['data']);
  }

  Future<void> deleteSubCategory(int id) async {
    await _dio.delete('/sub-categories/$id');
  }

  // ==========================================
  // QUIZZES
  // ==========================================
  Future<Map<String, dynamic>> getQuizzes({
    String? status,
    int? categoryId,
    String? source,
    String? search,
    String? sortBy,
    int? page,
    int? perPage,
  }) async {
    final query = <String, dynamic>{};
    if (status != null) query['status'] = status;
    if (categoryId != null) query['category_id'] = categoryId;
    if (source != null) query['source'] = source;
    if (search != null) query['search'] = search;
    if (sortBy != null) query['sort_by'] = sortBy;
    if (page != null) query['page'] = page;
    if (perPage != null) query['per_page'] = perPage;

    final response = await _dio.get('/quizzes', queryParameters: query);
    return response.data['data'] as Map<String, dynamic>;
  }


  Future<QuizModel> createQuiz(Map<String, dynamic> data) async {
    final response = await _dio.post('/quizzes', data: data);
    return QuizModel.fromJson(response.data['data']['quiz']);
  }

  Future<QuizModel> updateQuiz(String quizId, Map<String, dynamic> data) async {
    final response = await _dio.put('/quizzes/$quizId', data: data);
    return QuizModel.fromJson(response.data['data']);
  }

  Future<void> deleteQuiz(String quizId) async {
    await _dio.delete('/quizzes/$quizId');
  }

  Future<Map<String, dynamic>> getQuizDetail(String quizId) async {
    final response = await _dio.get('/quizzes/$quizId');
    return response.data['data'];
  }

  Future<Map<String, dynamic>> publishQuiz(String quizId) async {
    final response = await _dio.patch('/quizzes/$quizId/publish');
    return response.data;
  }

  Future<Map<String, dynamic>> duplicateQuiz(String quizId) async {
    final response = await _dio.post('/quizzes/$quizId/duplicate');
    return response.data;
  }

  Future<Map<String, dynamic>> toggleVisibility(String quizId) async {
    final response = await _dio.patch('/quizzes/$quizId/toggle-visibility');
    return response.data;
  }

  // ==========================================
  // QUESTIONS
  // ==========================================
  // Récupérer les questions d'un quiz (avec structure par round)
  Future<Map<String, dynamic>> getQuestions(String quizId) async {
    final response = await _dio.get('/quizzes/$quizId/questions');
    return response.data;
  }
  Future<QuestionModel> addQuestion(
    String quizId,
    Map<String, dynamic> data,
  ) async {
    final response = await _dio.post('/quizzes/$quizId/questions', data: data);
    return QuestionModel.fromJson(response.data['data']['question']);
  }

  Future<QuestionModel> updateQuestion(
    int questionId,
    Map<String, dynamic> data,
  ) async {
    final response = await _dio.post('/questions/$questionId', data: data);
    return QuestionModel.fromJson(response.data['data']);
  }

  Future<void> deleteQuestion(int questionId) async {
    await _dio.delete('/questions/$questionId');
  }

  // ==========================================
  // RÉPONSES
  // ==========================================
  Future<void> addAnswers(
    int questionId,
    List<Map<String, dynamic>> answers,
  ) async {
    await _dio.post(
      '/questions/$questionId/answers',
      data: {'answers': answers},
    );
  }

  // ==========================================
  // MÉDIAS
  // ==========================================
  Future<Map<String, dynamic>> uploadImage(
    int? questionId,
    String filePath,
  ) async {
    final formData = FormData.fromMap({
      'image': await MultipartFile.fromFile(filePath),
      if (questionId != null) 'question_id': questionId,
    });
    final response = await _dio.post('/upload/image', data: formData);
    return response.data;
  }

  Future<Map<String, dynamic>> uploadAudio(
    int? questionId,
    String filePath,
  ) async {
    final formData = FormData.fromMap({
      'audio': await MultipartFile.fromFile(filePath),
      if (questionId != null) 'question_id': questionId,
    });
    final response = await _dio.post('/upload/audio', data: formData);
    return response.data;
  }

  Future<void> deleteMedia(int questionId) async {
    await _dio.delete('/upload/media', data: {'question_id': questionId});
  }

  // ==========================================
  // DEEPSEEK
  // ==========================================
  Future<Map<String, dynamic>> generateQuiz(Map<String, dynamic> data) async {
    final response = await _dio.post('/deepseek/generate', data: data);
    return response.data;
  }

  Future<Map<String, dynamic>> regenerateRound(
    String quizId,
    int roundNumber,
    bool replace,
  ) async {
    final response = await _dio.post(
      '/quizzes/$quizId/regenerate-round',
      data: {'round_number': roundNumber, 'replace': replace},
    );
    return response.data;
  }

  Future<Map<String, dynamic>> testDeepSeek() async {
    final response = await _dio.get('/deepseek/test');
    return response.data;
  }

  Future<Map<String, dynamic>> previewDeepSeek(
    Map<String, dynamic> data,
  ) async {
    final response = await _dio.post('/deepseek/preview', data: data);
    return response.data;
  }

  // ==========================================
  // PARTAGES
  // ==========================================
  Future<Map<String, dynamic>> createShare(
    String quizId, {
    String? permission,
    int? maxUses,
    int? expiresIn,
    String? sharedToEmail,
  }) async {
    final response = await _dio.post(
      '/quizzes/$quizId/share',
      data: {
        'permission': permission,
        'max_uses': maxUses,
        'expires_in': expiresIn,
        'shared_to_email': sharedToEmail,
      },
    );
    return response.data;
  }

  Future<Map<String, dynamic>> getMyShares() async {
    final response = await _dio.get('/my-shares');
    return response.data;
  }

  Future<void> deleteShare(String shareCode) async {
    await _dio.delete('/shares/$shareCode');
  }

  // ==========================================
  // BIBLIOTHÈQUE PUBLIQUE
  // ==========================================
  Future<Map<String, dynamic>> getPublicQuizzes({
    int? categoryId,
    int? subcategoryId,
    String? difficulty,
    String? gameMode,
    String? language,
    String? search,
    String? sortBy,
    int? page,
  }) async {
    final query = <String, dynamic>{};
    if (categoryId != null) query['category_id'] = categoryId;
    if (subcategoryId != null) query['subcategory_id'] = subcategoryId;
    if (difficulty != null) query['difficulty'] = difficulty;
    if (gameMode != null) query['game_mode'] = gameMode;
    if (language != null) query['language'] = language;
    if (search != null) query['search'] = search;
    if (sortBy != null) query['sort_by'] = sortBy;
    if (page != null) query['page'] = page;
    query['per_page'] = 12;

    final response = await _dio.get('/library', queryParameters: query);
    return response.data;
  }

  Future<List<CategoryModel>> getLibraryCategories() async {
    final response = await _dio.get('/library/categories');
    final List data = response.data['data'];
    return data.map((j) => CategoryModel.fromJson(j)).toList();
  }

  Future<Map<String, dynamic>> generateQuizWithLongTimeout(Map<String, dynamic> data) async {
    // Créer une instance temporaire avec timeout long
    final dioLong = Dio(BaseOptions(
      baseUrl: baseUrl,
      connectTimeout: const Duration(seconds: 180), // 3 minutes
      receiveTimeout: const Duration(seconds: 180),
      headers: {'Content-Type': 'application/json'},
    ));

    // Ajouter le token
    final token = Get.find<StorageService>().token;
    if (token != null && token.isNotEmpty) {
      dioLong.options.headers['Authorization'] = 'Bearer $token';
    }

    try {
      final response = await dioLong.post('/deepseek/generate', data: data);
      return response.data;
    } finally {
      dioLong.close();
    }
  }

  Future<List<SubCategoryModel>> getSubCategories(int categoryId) async {
    final response = await _dio.get('/categories/$categoryId/sub-categories');
    final List data = response.data['data'];
    return data.map((json) => SubCategoryModel.fromJson(json)).toList();
  }



}
