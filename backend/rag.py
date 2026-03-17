import os
from langchain_community.document_loaders import TextLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_community.vectorstores import Chroma
from langchain_community.embeddings import SentenceTransformerEmbeddings

DOCS_PATH = "../docs"
CHROMA_PATH = "chroma_db"

def load_documents():
    documents = []
    for filename in os.listdir(DOCS_PATH):
        if filename.endswith(".md"):
            filepath = os.path.join(DOCS_PATH, filename)
            try:
                loader = TextLoader(filepath, encoding="utf-8")
                documents.extend(loader.load())
                print(f"Loaded: {filename}")
            except Exception as e:
                print(f"Skipped {filename}: {e}")
    return documents

def create_vector_store():
    print("Loading documents...")
    documents = load_documents()

    splitter = RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=50)
    chunks = splitter.split_documents(documents)

    print(f"Creating embeddings for {len(chunks)} chunks...")
    embedding = SentenceTransformerEmbeddings(model_name="all-MiniLM-L6-v2")

    db = Chroma.from_documents(chunks, embedding, persist_directory=CHROMA_PATH)
    db.persist()
    print("Vector store created successfully!")
    return db

def load_vector_store():
    embedding = SentenceTransformerEmbeddings(model_name="all-MiniLM-L6-v2")
    db = Chroma(persist_directory=CHROMA_PATH, embedding_function=embedding)
    return db

def search_docs(query: str, db):
    results = db.similarity_search(query, k=3)
    context = "\n\n".join([doc.page_content for doc in results])
    return context