import 'package:web_socket_channel/web_socket_channel.dart';
import 'package:web_socket_channel/io.dart';
import 'package:get/get.dart';

class WebSocketService extends GetxService {
  WebSocketChannel? _channel;
  final RxBool isConnected = false.obs;
  final RxString lastMessage = ''.obs;

  Future<bool> connect(String ip, int port) async {
    try {
      _channel = IOWebSocketChannel.connect('ws://$ip:$port');
      isConnected.value = true;
      _listen();
      return true;
    } catch (e) {
      isConnected.value = false;
      return false;
    }
  }

  void _listen() {
    _channel?.stream.listen((message) {
      lastMessage.value = message;
      // Traiter les messages entrants (ex: buzzer_pressed, answer_result...)
    }, onError: (error) {
      isConnected.value = false;
    });
  }

  void sendMessage(Map<String, dynamic> data) {
    if (_channel != null && isConnected.value) {
      _channel!.sink.add(data);
    }
  }

  void disconnect() {
    _channel?.sink.close();
    isConnected.value = false;
  }
}