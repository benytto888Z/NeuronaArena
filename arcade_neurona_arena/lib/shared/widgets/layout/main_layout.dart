// lib/shared/widgets/layout/main_layout.dart

import 'package:flutter/material.dart';
import '../../../core/utils/responsive.dart';
import 'sidebar_widget.dart';
import 'mobile_drawer.dart';
import 'top_bar_widget.dart';

class MainLayout extends StatelessWidget {
  final String title;
  final String currentRoute;
  final Widget body;
  final List<Widget>? actions;
  final Widget? floatingActionButton;

  MainLayout({
    super.key,
    required this.title,
    required this.currentRoute,
    required this.body,
    this.actions,
    this.floatingActionButton,
  });

  final GlobalKey<ScaffoldState> _scaffoldKey = GlobalKey<ScaffoldState>();

  @override
  Widget build(BuildContext context) {
    final r = Responsive(context);

    return Scaffold(
      key: _scaffoldKey,
      drawer: r.showDrawer
          ? MobileDrawer(currentRoute: currentRoute)
          : null,
      floatingActionButton: floatingActionButton,
      body: Row(
        children: [
          if (r.showSidebar)
            SidebarWidget(currentRoute: currentRoute),
          Expanded(
            child: Column(
              children: [
                TopBarWidget(
                  title:       title,
                  actions:     actions,
                  scaffoldKey: _scaffoldKey,
                ),
                Expanded(child: body),
              ],
            ),
          ),
        ],
      ),
    );
  }
}