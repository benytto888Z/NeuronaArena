// lib/core/models/paginated_model.dart

class PaginatedModel<T> {
  final List<T> data;
  final int currentPage;
  final int lastPage;
  final int perPage;
  final int total;
  final String? nextPageUrl;
  final String? prevPageUrl;

  PaginatedModel({
    required this.data,
    this.currentPage = 1,
    this.lastPage = 1,
    this.perPage = 10,
    this.total = 0,
    this.nextPageUrl,
    this.prevPageUrl,
  });

  factory PaginatedModel.fromJson(
      Map<String, dynamic> json,
      T Function(Map<String, dynamic>) fromJsonT,
      ) {
    return PaginatedModel(
      data: json['data'] != null
          ? (json['data'] as List)
          .map((item) => fromJsonT(item as Map<String, dynamic>))
          .toList()
          : [],
      currentPage: json['current_page'] ?? 1,
      lastPage:    json['last_page'] ?? 1,
      perPage:     json['per_page'] ?? 10,
      total:       json['total'] ?? 0,
      nextPageUrl: json['next_page_url'],
      prevPageUrl: json['prev_page_url'],
    );
  }

  bool get hasNextPage => currentPage < lastPage;
  bool get hasPrevPage => currentPage > 1;
  bool get isEmpty     => data.isEmpty;
  bool get isNotEmpty  => data.isNotEmpty;
}