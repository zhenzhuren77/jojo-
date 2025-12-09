
import { StandData } from "../types";

export const generateStandCard = async (
  imageUrl: string,
  data: StandData
): Promise<string> => {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      reject(new Error("Could not get canvas context"));
      return;
    }

    // Card Dimensions
    const width = 800;
    const height = 1120;
    canvas.width = width;
    canvas.height = height;

    // --- Helper Functions ---
    const drawPolygon = (points: {x: number, y: number}[], color: string | CanvasGradient, strokeColor?: string, lineWidth?: number) => {
        ctx.beginPath();
        ctx.moveTo(points[0].x, points[0].y);
        for (let i = 1; i < points.length; i++) {
            ctx.lineTo(points[i].x, points[i].y);
        }
        ctx.closePath();
        ctx.fillStyle = color;
        ctx.fill();
        if (strokeColor && lineWidth) {
            ctx.strokeStyle = strokeColor;
            ctx.lineWidth = lineWidth;
            ctx.stroke();
        }
    };

    const drawHexagonRadar = (cx: number, cy: number, radius: number, stats: any) => {
        const labels = [
            { key: 'power', text: '破坏' },
            { key: 'speed', text: '速度' },
            { key: 'range', text: '射程' },
            { key: 'durability', text: '持久' },
            { key: 'precision', text: '精密' },
            { key: 'potential', text: '成长' }
        ];

        const statToVal = (val: string) => {
            const map: any = { 'A': 6, 'B': 5, 'C': 4, 'D': 3, 'E': 2, '∞': 7, '?': 0 };
            return map[val.toUpperCase()] || 1;
        };
        const maxVal = 7;

        // 1. Grid (Concentric Hexagons)
        ctx.lineWidth = 1;
        for (let level = 1; level <= 5; level++) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(168, 85, 247, ${0.1 + level * 0.1})`; 
            for (let i = 0; i < 6; i++) {
                const angle = (Math.PI / 3) * i - Math.PI / 2;
                const r = (radius / 5) * level;
                const px = cx + Math.cos(angle) * r;
                const py = cy + Math.sin(angle) * r;
                if (i === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.stroke();
        }

        // 2. Axes
        ctx.beginPath();
        ctx.strokeStyle = "rgba(168, 85, 247, 0.4)";
        for (let i = 0; i < 6; i++) {
            const angle = (Math.PI / 3) * i - Math.PI / 2;
            const px = cx + Math.cos(angle) * radius;
            const py = cy + Math.sin(angle) * radius;
            ctx.moveTo(cx, cy);
            ctx.lineTo(px, py);
        }
        ctx.stroke();

        // 3. Data Polygon
        ctx.beginPath();
        const dataPoints: {x: number, y: number}[] = [];
        for (let i = 0; i < 6; i++) {
            const statKey = labels[i].key;
            // @ts-ignore
            const val = statToVal(stats[statKey]);
            const angle = (Math.PI / 3) * i - Math.PI / 2;
            const r = (radius / maxVal) * val;
            const px = cx + Math.cos(angle) * r;
            const py = cy + Math.sin(angle) * r;
            dataPoints.push({x: px, y: py});
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fillStyle = "rgba(232, 121, 249, 0.5)"; // Pink fill
        ctx.fill();
        ctx.strokeStyle = "#fff";
        ctx.lineWidth = 2;
        ctx.stroke();

        // Points
        ctx.fillStyle = "#fff";
        dataPoints.forEach(p => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
            ctx.fill();
        });

        // 4. Labels
        ctx.font = "bold 14px 'ZCOOL QingKe HuangYou', sans-serif";
        ctx.fillStyle = "#fbbf24"; 
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        const labelRadius = radius + 20;
        
        for (let i = 0; i < 6; i++) {
            const angle = (Math.PI / 3) * i - Math.PI / 2;
            const lx = cx + Math.cos(angle) * labelRadius;
            const ly = cy + Math.sin(angle) * labelRadius;
            ctx.fillText(labels[i].text, lx, ly);
            
            // Draw Value
            // @ts-ignore
            const grade = stats[labels[i].key];
            ctx.fillStyle = "#fff";
            ctx.font = "bold 12px sans-serif";
            ctx.fillText(grade, lx, ly + 14);
            ctx.fillStyle = "#fbbf24"; 
            ctx.font = "bold 14px 'ZCOOL QingKe HuangYou', sans-serif";
        }
    };

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = imageUrl;

    img.onload = () => {
      // 1. Background
      const bgGrad = ctx.createLinearGradient(0, 0, width, height);
      bgGrad.addColorStop(0, "#0f0518");
      bgGrad.addColorStop(1, "#2e1065");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);
      
      // Noise/Nebula
      ctx.globalAlpha = 0.3;
      for(let i=0; i<100; i++) {
          ctx.fillStyle = Math.random() > 0.5 ? "#d8b4fe" : "#ec4899";
          ctx.beginPath();
          ctx.arc(Math.random()*width, Math.random()*height, Math.random()*2, 0, Math.PI*2);
          ctx.fill();
      }
      ctx.globalAlpha = 1.0;

      // 2. Main Frame (Outer)
      const margin = 20;
      const cornerRadius = 15;
      
      const frameGrad = ctx.createLinearGradient(0, 0, 0, height);
      frameGrad.addColorStop(0, "#a855f7"); // Purple 500
      frameGrad.addColorStop(0.5, "#4c1d95"); // Violet 900
      frameGrad.addColorStop(1, "#a855f7");

      // Outer Stroke
      ctx.lineWidth = 12;
      ctx.strokeStyle = frameGrad;
      ctx.beginPath();
      ctx.roundRect(margin/2, margin/2, width-margin, height-margin, cornerRadius);
      ctx.stroke();

      // Inner Background Area
      ctx.fillStyle = "#000";
      ctx.beginPath();
      ctx.roundRect(margin, margin, width - margin * 2, height - margin * 2, cornerRadius);
      ctx.fill();

      // 3. IMAGE
      const imgX = margin + 10;
      const imgY = 130;
      const imgW = width - (margin * 2) - 20;
      const imgH = 550; // Square-ish area

      ctx.save();
      ctx.beginPath();
      // Clip image area with angled bottom corner
      ctx.moveTo(imgX, imgY);
      ctx.lineTo(imgX + imgW, imgY);
      ctx.lineTo(imgX + imgW, imgY + imgH);
      ctx.lineTo(imgX, imgY + imgH);
      ctx.closePath();
      ctx.clip();
      
      ctx.drawImage(img, imgX, imgY, imgW, imgW * (img.height/img.width)); // Keep aspect ratio but fit width
      ctx.restore();

      // Image Border
      ctx.strokeStyle = "#d946ef"; // Pink
      ctx.lineWidth = 2;
      ctx.strokeRect(imgX, imgY, imgW, imgH);
      
      // 4. HEADER
      // Top Bar shape
      const headerH = 100;
      ctx.fillStyle = "#1e1b4b"; // Dark Indigo
      ctx.beginPath();
      ctx.moveTo(margin, margin + 20);
      ctx.lineTo(width - margin, margin + 20);
      ctx.lineTo(width - margin, margin + headerH);
      ctx.lineTo(margin, margin + headerH - 10); // Slight angle
      ctx.closePath();
      ctx.fill();
      
      // Accent Line
      ctx.strokeStyle = "#fbbf24"; // Gold
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(margin, margin + 25);
      ctx.lineTo(width/2, margin + 25);
      ctx.lineTo(width - margin - 60, margin + 25);
      ctx.stroke();

      // Stand Master Label
      ctx.fillStyle = "#fbbf24";
      ctx.font = "bold 18px 'ZCOOL QingKe HuangYou', sans-serif";
      ctx.fillText("STAND MASTER / 替身使者", margin + 30, margin + 50);

      // Stand Name
      ctx.fillStyle = "#fff";
      ctx.shadowColor = "#d946ef";
      ctx.shadowBlur = 10;
      ctx.font = "italic 900 56px 'ZCOOL QingKe HuangYou', sans-serif";
      ctx.fillText(data.name, margin + 30, margin + 100);
      ctx.shadowBlur = 0;

      // TOP RIGHT ICON ("替")
      const iconX = width - margin - 50;
      const iconY = margin + 60;
      // Circle
      ctx.beginPath();
      ctx.arc(iconX, iconY, 32, 0, Math.PI * 2);
      ctx.fillStyle = "#000";
      ctx.fill();
      ctx.strokeStyle = "#d946ef";
      ctx.lineWidth = 3;
      ctx.stroke();
      // Character
      ctx.fillStyle = "#d946ef"; // Pink text
      ctx.font = "bold 40px 'ZCOOL QingKe HuangYou', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("替", iconX, iconY + 4);


      // 5. BOTTOM SECTION
      const bottomStartY = imgY + imgH + 15;
      
      // A. ABILITY PANEL (Full Width Rounded Rect)
      const abilityBoxH = 140;
      const abilityBoxY = bottomStartY;
      
      const abilityGrad = ctx.createLinearGradient(margin + 10, abilityBoxY, width - margin - 10, abilityBoxY + abilityBoxH);
      abilityGrad.addColorStop(0, "rgba(76, 29, 149, 0.9)"); // Purple 900
      abilityGrad.addColorStop(1, "rgba(124, 58, 237, 0.7)"); // Violet 600

      ctx.fillStyle = abilityGrad;
      ctx.beginPath();
      ctx.roundRect(margin + 10, abilityBoxY, width - (margin * 2) - 20, abilityBoxH, 12);
      ctx.fill();
      ctx.strokeStyle = "#a855f7";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Ability Text
      ctx.textAlign = "left";
      ctx.textBaseline = "top";
      // Title
      ctx.fillStyle = "#fff";
      ctx.font = "bold 28px 'ZCOOL QingKe HuangYou', sans-serif";
      ctx.fillText(`【能力: ${data.abilityName}】`, margin + 30, abilityBoxY + 20);
      // Desc
      ctx.fillStyle = "#e2e8f0";
      ctx.font = "18px 'Inter', sans-serif";
      const descW = width - (margin * 2) - 60;
      let line = "";
      const words = data.description.split("");
      let lineY = abilityBoxY + 60;
      
      for (let i = 0; i < words.length; i++) {
        const testLine = line + words[i];
        if (ctx.measureText(testLine).width > descW && i > 0) {
            ctx.fillText(line, margin + 30, lineY);
            line = words[i];
            lineY += 26;
        } else {
            line = testLine;
        }
      }
      ctx.fillText(line, margin + 30, lineY);


      // B. STATS AREA (Bottom Split)
      const statsAreaY = abilityBoxY + abilityBoxH + 15;
      const statsAreaH = height - statsAreaY - margin - 10;
      
      // LEFT: TEXT GRID (60% width)
      const statsLeftW = (width - margin * 2) * 0.55;
      
      const statLabels = [
          { k: 'power', l: '破坏力' }, { k: 'speed', l: '速度' }, { k: 'range', l: '射程' },
          { k: 'durability', l: '持久力' }, { k: 'precision', l: '精密度' }, { k: 'potential', l: '成长性' }
      ];

      // Grid Config
      const colCount = 3;
      const rowCount = 2;
      const cellW = statsLeftW / colCount;
      const cellH = statsAreaH / rowCount;

      statLabels.forEach((stat, index) => {
          const col = index % colCount;
          const row = Math.floor(index / colCount);
          
          const cx = margin + 20 + col * cellW + cellW/2;
          const cy = statsAreaY + row * cellH + cellH/2;

          ctx.textAlign = "center";
          
          // Label
          ctx.fillStyle = "#94a3b8"; // Slate 400
          ctx.font = "14px 'ZCOOL QingKe HuangYou', sans-serif";
          ctx.fillText(stat.l, cx, cy - 20);

          // Value
          // @ts-ignore
          const val = data.stats[stat.k];
          ctx.fillStyle = val === 'A' || val === '∞' ? "#fbbf24" : "#fff";
          ctx.font = "bold 40px 'ZCOOL QingKe HuangYou', sans-serif";
          ctx.fillText(val, cx, cy + 15);
      });

      // Divider Line
      ctx.beginPath();
      ctx.moveTo(margin + statsLeftW + 10, statsAreaY + 20);
      ctx.lineTo(margin + statsLeftW + 10, statsAreaY + statsAreaH - 20);
      ctx.strokeStyle = "#333";
      ctx.lineWidth = 1;
      ctx.stroke();

      // RIGHT: RADAR CHART
      const radarCenterX = margin + statsLeftW + ((width - margin * 2 - statsLeftW) / 2);
      const radarCenterY = statsAreaY + statsAreaH / 2;
      drawHexagonRadar(radarCenterX, radarCenterY, 80, data.stats);


      // 6. OVERLAY DECORATION
      // Bottom Right vertical text
      ctx.save();
      ctx.translate(width - 25, height - 120);
      ctx.rotate(-Math.PI / 2);
      ctx.fillStyle = "rgba(0,0,0,0.3)";
      ctx.font = "bold 50px 'Times New Roman'";
      ctx.fillText("MENACING", 0, 0);
      ctx.restore();

      // Bottom Left sound effect
      ctx.fillStyle = "rgba(255,255,255,0.1)";
      ctx.font = "bold 80px 'Times New Roman'";
      ctx.textAlign = "left";
      ctx.fillText("ゴゴ", margin + 20, height - 30);
      
      // Holographic Foil
      ctx.save();
      ctx.globalCompositeOperation = "overlay";
      ctx.globalAlpha = 0.4;
      const holo = ctx.createLinearGradient(0, 0, width, height);
      holo.addColorStop(0, "red");
      holo.addColorStop(0.2, "orange");
      holo.addColorStop(0.4, "yellow");
      holo.addColorStop(0.6, "green");
      holo.addColorStop(0.8, "blue");
      holo.addColorStop(1, "violet");
      ctx.fillStyle = holo;
      ctx.fillRect(0,0, width, height);
      ctx.restore();

      // Footer
      ctx.fillStyle = "#64748b";
      ctx.font = "10px sans-serif";
      ctx.textAlign = "right";
      ctx.fillText("GENERATED BY GEMINI 2.5 FLASH", width - 30, height - 8);

      resolve(canvas.toDataURL("image/png"));
    };

    img.onerror = (err) => {
        reject(err);
    };
  });
};
