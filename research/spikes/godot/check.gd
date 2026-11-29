extends SceneTree

func _initialize() -> void:
	call_deferred("run")

func run() -> void:
	var report := {"engine": Engine.get_version_info().string, "mode": "headless native; not a web export"}
	var document := GLTFDocument.new()
	var state := GLTFState.new()
	var err := document.append_from_file("res://CesiumMan.glb", state)
	if err != OK:
		push_error("GLB import failed")
		quit(1)
		return
	var model := document.generate_scene(state)
	root.add_child(model)
	var skeletons := model.find_children("*", "Skeleton3D", true, false)
	var players := model.find_children("*", "AnimationPlayer", true, false)
	report.skeletons = skeletons.size()
	report.animation_players = players.size()
	var clips := []
	for player in players:
		for clip in player.get_animation_list():
			if clip != "RESET":
				clips.append(clip)
	report.animation_clips = clips
	if skeletons.is_empty() or clips.is_empty():
		quit(1)
		return
	var player: AnimationPlayer = players[0]
	player.play(clips[0])
	player.advance(0.5)
	var map := NavigationServer3D.map_create()
	NavigationServer3D.map_set_active(map, true)
	NavigationServer3D.map_set_use_async_iterations(map, false)
	NavigationServer3D.map_set_up(map, Vector3.UP)
	var navmesh := NavigationMesh.new()
	navmesh.vertices = PackedVector3Array([
		Vector3(-5,0,-5),Vector3(5,0,-5),Vector3(5,0,5),Vector3(-5,0,5),
		Vector3(-1,0,-1),Vector3(1,0,-1),Vector3(1,0,1),Vector3(-1,0,1)
	])
	for polygon in [[0,4,5,1],[1,5,6,2],[2,6,7,3],[3,7,4,0]]:
		navmesh.add_polygon(PackedInt32Array(polygon))
	var region := NavigationServer3D.region_create()
	NavigationServer3D.region_set_enabled(region, true)
	NavigationServer3D.region_set_use_async_iterations(region, false)
	NavigationServer3D.region_set_navigation_mesh(region, navmesh)
	NavigationServer3D.region_set_map(region, map)
	NavigationServer3D.set_active(true)
	await physics_frame
	NavigationServer3D.map_force_update(map)
	await physics_frame
	report.navigation_iteration = NavigationServer3D.map_get_iteration_id(map)
	report.navmesh_vertices = navmesh.vertices.size()
	report.navmesh_polygons = navmesh.get_polygon_count()
	report.region_enabled = NavigationServer3D.region_get_enabled(region)
	report.closest_start = str(NavigationServer3D.map_get_closest_point(map,Vector3(-4,0,0)))
	report.region_count = NavigationServer3D.map_get_regions(map).size()
	var path := NavigationServer3D.map_get_path(map,Vector3(-4,0,0),Vector3(4,0,0),true)
	report.path_points = []
	for point in path:
		report.path_points.append([point.x,point.y,point.z])
	var crosses := false
	for i in range(path.size()-1):
		for step in range(101):
			var point := path[i].lerp(path[i+1],float(step)/100.0)
			if abs(point.x) < 0.99 and abs(point.z) < 0.99:
				crosses = true
	report.pass = path.size() >= 3 and not crosses
	NavigationServer3D.free_rid(region)
	NavigationServer3D.free_rid(map)
	var file := FileAccess.open("res://report.json", FileAccess.WRITE)
	file.store_string(JSON.stringify(report,"  "))
	file.close()
	print(JSON.stringify(report))
	model.queue_free()
	quit(0 if report.pass else 1)
