export const fxaaShader = `
fn fxaaLuma(rgb: vec3f) -> f32 {
  return dot(rgb, vec3f(0.299, 0.587, 0.114));
}

fn fxaaSample(uv: vec2f) -> vec3f {
  return textureSampleLevel(sourceTextureSampler, sourceSampler, uv, 0).rgb;
}

fn applyPostProcess(color: vec4f, uv: vec2f) -> vec4f {
  let pixel = 1.0 / vec2f(textureDimensions(sourceTextureSampler));
  let nw = fxaaLuma(fxaaSample(uv + pixel * vec2f(-1, -1)));
  let ne = fxaaLuma(fxaaSample(uv + pixel * vec2f(1, -1)));
  let sw = fxaaLuma(fxaaSample(uv + pixel * vec2f(-1, 1)));
  let se = fxaaLuma(fxaaSample(uv + pixel * vec2f(1, 1)));
  let center = fxaaLuma(color.rgb);
  let low = min(center, min(min(nw, ne), min(sw, se)));
  let high = max(center, max(max(nw, ne), max(sw, se)));
  if (high - low < max(0.0312, high * 0.125)) {
    return color;
  }
  var direction = vec2f(-(nw + ne - sw - se), nw + sw - ne - se);
  let reduction = max((nw + ne + sw + se) * 0.03125, 0.0078125);
  direction = clamp(
    direction / (min(abs(direction.x), abs(direction.y)) + reduction),
    vec2f(-8), vec2f(8)
  ) * pixel;
  let inner = 0.5 * (
    fxaaSample(uv - direction / 6.0) + fxaaSample(uv + direction / 6.0)
  );
  let outer = inner * 0.5 + 0.25 * (
    fxaaSample(uv - direction * 0.5) + fxaaSample(uv + direction * 0.5)
  );
  let outerLuma = fxaaLuma(outer);
  return vec4f(select(outer, inner, outerLuma < low || outerLuma > high),
    color.a);
}
`
