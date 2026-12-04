// ステージ：画面（canvas）と床

const canvas = document.getElementById("stage");
const ctx = canvas.getContext("2d");

const floor = { x: 0, y: 320, w: 640, h: 40 };

// 床を描く（★ main.js の draw から呼ばれる）
function drawStage() {
  ctx.fillStyle = "#203060";
  ctx.fillRect(floor.x, floor.y, floor.w, floor.h);
}

// 木の葉を作る
let leaves = [];

function resetLeaves() {
  leaves = [];

  for (let i = 0; i < 6; i++) {
    leaves.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      baseX: 0,
      size: 18,
      speed: 60 + Math.random() * 40,
      angle: Math.random() * Math.PI * 2,
      swaySpeed: 2,
      swayWidth: 25
    });

    leaves[i].baseX = leaves[i].x;
  }
}

// 木の葉を動かす
function updateLeaves(dt) {
  for (const leaf of leaves) {
    leaf.y = leaf.y + leaf.speed * dt;
    leaf.angle = leaf.angle + leaf.swaySpeed * dt;

    leaf.x = leaf.baseX + Math.sin(leaf.angle) * leaf.swayWidth;

    // 画面の下まで来たら上に戻す
    if (leaf.y > canvas.height) {
      leaf.y = -leaf.size;
      leaf.baseX = Math.random() * canvas.width;
    }
  }
}

// 木の葉を描く
function drawLeaves() {
  for (const leaf of leaves) {
    ctx.save();
    ctx.translate(leaf.x, leaf.y);
    ctx.rotate(Math.sin(leaf.angle) * 0.5);

    ctx.fillStyle = "#8bc34a";
    ctx.beginPath();
    ctx.ellipse(0, 0, leaf.size, leaf.size / 2, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }
}

// プレイヤーと木の葉の当たり判定
function collideWithLeaves() {
  for (const leaf of leaves) {
    const leafBox = {
      x: leaf.x - leaf.size,
      y: leaf.y - leaf.size / 2,
      w: leaf.size * 2,
      h: leaf.size
    };

    if (aabb(player, leafBox) && player.hitTimer <= 0) {
      player.hp = player.hp - 1;
      player.hitTimer = HIT_TIME;
      break;
    }
  }
}