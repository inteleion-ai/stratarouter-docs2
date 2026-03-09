"""
# API Reference

## Router

### `Router(encoder, dimension, threshold)`
Main router class.

### Methods

#### `add(route: Route)`
Add a route.

#### `build_index()`
Build routing index.

#### `route(text: str) -> RouteResult`
Route a query.

## Route

### `Route(id, keywords, examples)`
Route definition.

## RouteResult

Result object with route_id, confidence, scores, latency.
"""