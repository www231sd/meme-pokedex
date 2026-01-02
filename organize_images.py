import os
import shutil

# 定义源目录和目标目录
SOURCE_DIR = "./图片"
DEST_DIR = "./src/assets/images"

# 植物列表
PLANTS = [
    "禁止蕉绿",
    "鸭梨变小",
    "好柿发生",
    "蒜了",
    "薪尽自然凉",
    "桃之夭夭",
    "梅事",
    "荔志",
    "我想开了",
    "芋泥啵啵",
    "芹兽",
    "姜还是老的辣"
]

# 阶段映射
STAGES = {
    "种子阶段.png": "seed.png",
    "生长阶段.png": "growing.png",
    "成熟阶段.png": "mature.png"
}

# 背景图片映射
BACKGROUNDS = {
    "早晨背景.png": "morning.jpg",
    "下午背景.png": "afternoon.jpg",
    "傍晚背景.png": "evening.jpg",
    "夜晚背景.png": "night.jpg"
}

# 图标映射
ICONS = {
    "浇水图标.png": "watering.png",
    "施肥图标.png": "fertilizing.png",
    "音效图标.png": "audio.png",
    "收获图标.png": "harvest.png",
    "重置图标.png": "reset.png"
}

# 治愈签文背景映射
SIGN_BACKGROUNDS = {
    "生成治愈签文背景图.png": "sign_bg_1.jpg",
    "生成治愈签文背景图 (1).png": "sign_bg_2.jpg",
    "生成治愈签文背景图 (2).png": "sign_bg_3.jpg",
    "生成治愈签文背景图 (3).png": "sign_bg_4.jpg",
    "生成治愈签文背景图 (4).png": "sign_bg_5.jpg"
}

def main():
    # 创建目标目录结构
    os.makedirs(DEST_DIR, exist_ok=True)
    
    # 复制植物图片
    for plant in PLANTS:
        plant_source = os.path.join(SOURCE_DIR, plant)
        plant_dest = os.path.join(DEST_DIR, plant)
        os.makedirs(plant_dest, exist_ok=True)
        
        for src_name, dest_name in STAGES.items():
            src_path = os.path.join(plant_source, src_name)
            dest_path = os.path.join(plant_dest, dest_name)
            if os.path.exists(src_path):
                shutil.copy2(src_path, dest_path)
                print(f"复制: {src_path} -> {dest_path}")
            else:
                print(f"警告: {src_path} 不存在")
    
    # 复制背景图片
    background_source = os.path.join(SOURCE_DIR, "背景图片")
    background_dest = os.path.join(DEST_DIR, "backgrounds")
    os.makedirs(background_dest, exist_ok=True)
    
    for src_name, dest_name in BACKGROUNDS.items():
        src_path = os.path.join(background_source, src_name)
        dest_path = os.path.join(background_dest, dest_name)
        if os.path.exists(src_path):
            shutil.copy2(src_path, dest_path)
            print(f"复制: {src_path} -> {dest_path}")
        else:
            print(f"警告: {src_path} 不存在")
    
    # 复制图标图片
    icon_source = os.path.join(SOURCE_DIR, "图标图片（5张）")
    icon_dest = os.path.join(DEST_DIR, "icons")
    os.makedirs(icon_dest, exist_ok=True)
    
    for src_name, dest_name in ICONS.items():
        src_path = os.path.join(icon_source, src_name)
        dest_path = os.path.join(icon_dest, dest_name)
        if os.path.exists(src_path):
            shutil.copy2(src_path, dest_path)
            print(f"复制: {src_path} -> {dest_path}")
        else:
            print(f"警告: {src_path} 不存在")
    
    # 复制治愈签文背景图
    sign_source = os.path.join(SOURCE_DIR, "治愈签文背景图（5张）")
    sign_dest = os.path.join(DEST_DIR, "sign_backgrounds")
    os.makedirs(sign_dest, exist_ok=True)
    
    for src_name, dest_name in SIGN_BACKGROUNDS.items():
        src_path = os.path.join(sign_source, src_name)
        dest_path = os.path.join(sign_dest, dest_name)
        if os.path.exists(src_path):
            shutil.copy2(src_path, dest_path)
            print(f"复制: {src_path} -> {dest_path}")
        else:
            print(f"警告: {src_path} 不存在")
    
    print("\n图片组织完成！")

if __name__ == "__main__":
    main()