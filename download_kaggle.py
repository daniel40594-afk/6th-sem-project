import kagglehub

# Download latest version
path = kagglehub.dataset_download("uom220338n/personal-finance-dataset")

print("Path to dataset files:", path)
