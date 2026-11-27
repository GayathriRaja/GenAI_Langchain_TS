  <!--
  Retrieval Augmented Generation(RAG) -> It allows AI model to answer using the information based on documents or database instead of replying only on training data.
  -->
  
  <!-- 
    Embeddings Concept-> It will convert text or sentance into list of number
    The complete list forms mathematical pattern represenating a sentence meaning.
    That pattern is compared with another complete pattern to calculate how simialr the two meanings
    are.

    text-embedding-3-small -> default -> 1,536 dimensions(Basically the sentence is
    converted to list of number pattern with this many dimesions)

    Example: "JAVSCTIPT" -> [0.11, 0.67, 0.32, ...........................................]

    It uses dot product, Euclidean distance and Cosine similarity(IMPLEMENTATION IN similarity.js)

    Ranges between -1 to 1,
    1 -> same direction, very similar
    0.5 -> somewhat similar
    0 -> unrelated directions
    -1 -> completely Opposite directions
-->




<!-- 
    Project Concepts: 

    ----- check assignment folder -----
    Movie recommender project
        1. List of movie titles with description input
        2. the user inputs some prefrences about movies
        3. The system will recommond some movies
-->

<!-- 

      Vector Databse concept:

---------------------------------------------------------------------------------------------------
      A vector database searches by meaning or similarity.
      The words are different, but the meanings are related. A vector database can recognize this relationship. 
      Text → Embedding model → Vector → Vector database

      An embedding model converts text into a list of numbers called a vector. Pinecone or Chroma stores those vectors and quickly finds the most similar ones.
---------------------------------------------------------------------------------------------------



      A database designed to story embeddings(numerical represenation of data) and
      retrieve item of similar meanings or pattern using similarity search.

      Vector -> ordered list of numbers used to represent an object such as text, audio,
      image in a form that computer can understand



    Databse vector  analogy to mysql
      MySQL database  → ChromaDB
      MySQL table     → ChromaDB collection
      MySQL row       → ChromaDB record



 -->
