// lib/core/interceptors/error_interceptor.dart

import 'package:dio/dio.dart';
import 'package:flutter/foundation.dart';

class ErrorInterceptor extends Interceptor {
  @override
  void onError(DioException err, ErrorInterceptorHandler handler) {
    final errorMessage = _getErrorMessage(err);

    if (kDebugMode) {
      print('╔══════════════════════════════════════');
      print('║ API ERROR');
      print('║ URL: ${err.requestOptions.uri}');
      print('║ Method: ${err.requestOptions.method}');
      print('║ Status: ${err.response?.statusCode}');
      print('║ Message: $errorMessage');
      print('╚══════════════════════════════════════');
    }

    // Créer une erreur enrichie
    final enrichedError = DioException(
      requestOptions: err.requestOptions,
      response: err.response,
      type: err.type,
      error: errorMessage,
      message: errorMessage,
    );

    handler.next(enrichedError);
  }

  String? _getErrorMessage(DioException err) {
    switch (err.type) {
      case DioExceptionType.connectionTimeout:
        return 'Connexion au serveur trop lente. Réessayez.';

      case DioExceptionType.sendTimeout:
        return 'Envoi des données trop long. Réessayez.';

      case DioExceptionType.receiveTimeout:
        return 'Le serveur met trop de temps à répondre.';

      case DioExceptionType.connectionError:
     //   return err.message;
       return 'Impossible de se connecter au serveur. Vérifiez votre connexion.';

      case DioExceptionType.badCertificate:
        return 'Certificat de sécurité invalide.';

      case DioExceptionType.cancel:
        return 'Requête annulée.';

      case DioExceptionType.badResponse:
        return _handleBadResponse(err.response);

      case DioExceptionType.unknown:
        return err.message ?? 'Erreur inconnue.';
    }
  }

  String _handleBadResponse(Response? response) {
    if (response == null) return 'Pas de réponse du serveur.';

    final data = response.data;

    // Essayer d'extraire le message d'erreur du JSON Laravel
    if (data is Map<String, dynamic>) {
      // Message direct
      if (data['message'] != null) {
        return data['message'].toString();
      }

      // Erreurs de validation
      if (data['errors'] != null) {
        final errors = data['errors'] as Map<String, dynamic>;
        return errors.values
            .map((e) => e is List ? e.first : e.toString())
            .join('\n');
      }
    }

    // Messages par code HTTP
    return switch (response.statusCode) {
      400 => 'Requête invalide.',
      401 => 'Non authentifié. Reconnectez-vous.',
      403 => 'Accès refusé.',
      404 => 'Ressource introuvable.',
      422 => 'Données invalides.',
      429 => 'Trop de requêtes. Attendez un peu.',
      500 => 'Erreur interne du serveur.',
      502 => 'Serveur temporairement indisponible.',
      503 => 'Service en maintenance.',
      _   => 'Erreur HTTP ${response.statusCode}.',
    };
  }
}