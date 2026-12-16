--- 
title: datasets
hide_title: false
hide_table_of_contents: false
keywords:
  - datasets
  - aiplatform
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the datasets resource in the google aiplatform service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>datasets</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="datasets" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.aiplatform.datasets" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' },
        { label: 'datasets_get', value: 'datasets_get' },
        { label: 'datasets_list', value: 'datasets_list' }
    ]}
>
<TabItem value="get">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Output only. Identifier. The resource name of the Dataset. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/datasets/&#123;dataset&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this Dataset was created.</td>
</tr>
<tr>
    <td><CopyableCode code="dataItemCount" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The number of DataItems in this Dataset. Only apply for non-structured Dataset.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>The description of the Dataset.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The user-defined name of the Dataset. The name can be up to 128 characters long and can consist of any UTF-8 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionSpec" /></td>
    <td><code>object</code></td>
    <td>Customer-managed encryption key spec for a Dataset. If set, this Dataset and all sub-resources of this Dataset will be secured by this key. (id: GoogleCloudAiplatformV1EncryptionSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Used to perform consistent read-modify-write updates. If not set, a blind "overwrite" update happens.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>The labels with user-defined metadata to organize your Datasets. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one Dataset (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "aiplatform.googleapis.com/" and are immutable. Following system labels exist for each Dataset: * "aiplatform.googleapis.com/dataset_metadata_schema": output only, its value is the metadata_schema's title.</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>any</code></td>
    <td>Required. Additional information about the Dataset.</td>
</tr>
<tr>
    <td><CopyableCode code="metadataArtifact" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource name of the Artifact that was created in MetadataStore when creating the Dataset. The Artifact resource name pattern is `projects/&#123;project&#125;/locations/&#123;location&#125;/metadataStores/&#123;metadata_store&#125;/artifacts/&#123;artifact&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="metadataSchemaUri" /></td>
    <td><code>string</code></td>
    <td>Required. Points to a YAML file stored on Google Cloud Storage describing additional information about the Dataset. The schema is defined as an OpenAPI 3.0.2 Schema Object. The schema files that can be used here are found in gs://google-cloud-aiplatform/schema/dataset/metadata/.</td>
</tr>
<tr>
    <td><CopyableCode code="modelReference" /></td>
    <td><code>string</code></td>
    <td>Optional. Reference to the public base model last used by the dataset. Only set for prompt datasets.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="savedQueries" /></td>
    <td><code>array</code></td>
    <td>All SavedQueries belong to the Dataset will be returned in List/Get Dataset response. The annotation_specs field will not be populated except for UI cases which will only use annotation_spec_count. In CreateDataset request, a SavedQuery is created together if this field is set, up to one SavedQuery can be set in CreateDatasetRequest. The SavedQuery should not contain any AnnotationSpec.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this Dataset was last updated.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Output only. Identifier. The resource name of the Dataset. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/datasets/&#123;dataset&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this Dataset was created.</td>
</tr>
<tr>
    <td><CopyableCode code="dataItemCount" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The number of DataItems in this Dataset. Only apply for non-structured Dataset.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>The description of the Dataset.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The user-defined name of the Dataset. The name can be up to 128 characters long and can consist of any UTF-8 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionSpec" /></td>
    <td><code>object</code></td>
    <td>Customer-managed encryption key spec for a Dataset. If set, this Dataset and all sub-resources of this Dataset will be secured by this key. (id: GoogleCloudAiplatformV1EncryptionSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Used to perform consistent read-modify-write updates. If not set, a blind "overwrite" update happens.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>The labels with user-defined metadata to organize your Datasets. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one Dataset (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "aiplatform.googleapis.com/" and are immutable. Following system labels exist for each Dataset: * "aiplatform.googleapis.com/dataset_metadata_schema": output only, its value is the metadata_schema's title.</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>any</code></td>
    <td>Required. Additional information about the Dataset.</td>
</tr>
<tr>
    <td><CopyableCode code="metadataArtifact" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource name of the Artifact that was created in MetadataStore when creating the Dataset. The Artifact resource name pattern is `projects/&#123;project&#125;/locations/&#123;location&#125;/metadataStores/&#123;metadata_store&#125;/artifacts/&#123;artifact&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="metadataSchemaUri" /></td>
    <td><code>string</code></td>
    <td>Required. Points to a YAML file stored on Google Cloud Storage describing additional information about the Dataset. The schema is defined as an OpenAPI 3.0.2 Schema Object. The schema files that can be used here are found in gs://google-cloud-aiplatform/schema/dataset/metadata/.</td>
</tr>
<tr>
    <td><CopyableCode code="modelReference" /></td>
    <td><code>string</code></td>
    <td>Optional. Reference to the public base model last used by the dataset. Only set for prompt datasets.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="savedQueries" /></td>
    <td><code>array</code></td>
    <td>All SavedQueries belong to the Dataset will be returned in List/Get Dataset response. The annotation_specs field will not be populated except for UI cases which will only use annotation_spec_count. In CreateDataset request, a SavedQuery is created together if this field is set, up to one SavedQuery can be set in CreateDatasetRequest. The SavedQuery should not contain any AnnotationSpec.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this Dataset was last updated.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="datasets_get">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Output only. Identifier. The resource name of the Dataset. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/datasets/&#123;dataset&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this Dataset was created.</td>
</tr>
<tr>
    <td><CopyableCode code="dataItemCount" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The number of DataItems in this Dataset. Only apply for non-structured Dataset.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>The description of the Dataset.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The user-defined name of the Dataset. The name can be up to 128 characters long and can consist of any UTF-8 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionSpec" /></td>
    <td><code>object</code></td>
    <td>Customer-managed encryption key spec for a Dataset. If set, this Dataset and all sub-resources of this Dataset will be secured by this key. (id: GoogleCloudAiplatformV1EncryptionSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Used to perform consistent read-modify-write updates. If not set, a blind "overwrite" update happens.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>The labels with user-defined metadata to organize your Datasets. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one Dataset (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "aiplatform.googleapis.com/" and are immutable. Following system labels exist for each Dataset: * "aiplatform.googleapis.com/dataset_metadata_schema": output only, its value is the metadata_schema's title.</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>any</code></td>
    <td>Required. Additional information about the Dataset.</td>
</tr>
<tr>
    <td><CopyableCode code="metadataArtifact" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource name of the Artifact that was created in MetadataStore when creating the Dataset. The Artifact resource name pattern is `projects/&#123;project&#125;/locations/&#123;location&#125;/metadataStores/&#123;metadata_store&#125;/artifacts/&#123;artifact&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="metadataSchemaUri" /></td>
    <td><code>string</code></td>
    <td>Required. Points to a YAML file stored on Google Cloud Storage describing additional information about the Dataset. The schema is defined as an OpenAPI 3.0.2 Schema Object. The schema files that can be used here are found in gs://google-cloud-aiplatform/schema/dataset/metadata/.</td>
</tr>
<tr>
    <td><CopyableCode code="modelReference" /></td>
    <td><code>string</code></td>
    <td>Optional. Reference to the public base model last used by the dataset. Only set for prompt datasets.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="savedQueries" /></td>
    <td><code>array</code></td>
    <td>All SavedQueries belong to the Dataset will be returned in List/Get Dataset response. The annotation_specs field will not be populated except for UI cases which will only use annotation_spec_count. In CreateDataset request, a SavedQuery is created together if this field is set, up to one SavedQuery can be set in CreateDatasetRequest. The SavedQuery should not contain any AnnotationSpec.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this Dataset was last updated.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="datasets_list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Output only. Identifier. The resource name of the Dataset. Format: `projects/&#123;project&#125;/locations/&#123;location&#125;/datasets/&#123;dataset&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this Dataset was created.</td>
</tr>
<tr>
    <td><CopyableCode code="dataItemCount" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The number of DataItems in this Dataset. Only apply for non-structured Dataset.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>The description of the Dataset.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>Required. The user-defined name of the Dataset. The name can be up to 128 characters long and can consist of any UTF-8 characters.</td>
</tr>
<tr>
    <td><CopyableCode code="encryptionSpec" /></td>
    <td><code>object</code></td>
    <td>Customer-managed encryption key spec for a Dataset. If set, this Dataset and all sub-resources of this Dataset will be secured by this key. (id: GoogleCloudAiplatformV1EncryptionSpec)</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Used to perform consistent read-modify-write updates. If not set, a blind "overwrite" update happens.</td>
</tr>
<tr>
    <td><CopyableCode code="labels" /></td>
    <td><code>object</code></td>
    <td>The labels with user-defined metadata to organize your Datasets. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one Dataset (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "aiplatform.googleapis.com/" and are immutable. Following system labels exist for each Dataset: * "aiplatform.googleapis.com/dataset_metadata_schema": output only, its value is the metadata_schema's title.</td>
</tr>
<tr>
    <td><CopyableCode code="metadata" /></td>
    <td><code>any</code></td>
    <td>Required. Additional information about the Dataset.</td>
</tr>
<tr>
    <td><CopyableCode code="metadataArtifact" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource name of the Artifact that was created in MetadataStore when creating the Dataset. The Artifact resource name pattern is `projects/&#123;project&#125;/locations/&#123;location&#125;/metadataStores/&#123;metadata_store&#125;/artifacts/&#123;artifact&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="metadataSchemaUri" /></td>
    <td><code>string</code></td>
    <td>Required. Points to a YAML file stored on Google Cloud Storage describing additional information about the Dataset. The schema is defined as an OpenAPI 3.0.2 Schema Object. The schema files that can be used here are found in gs://google-cloud-aiplatform/schema/dataset/metadata/.</td>
</tr>
<tr>
    <td><CopyableCode code="modelReference" /></td>
    <td><code>string</code></td>
    <td>Optional. Reference to the public base model last used by the dataset. Only set for prompt datasets.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzi" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="satisfiesPzs" /></td>
    <td><code>boolean</code></td>
    <td>Output only. Reserved for future use.</td>
</tr>
<tr>
    <td><CopyableCode code="savedQueries" /></td>
    <td><code>array</code></td>
    <td>All SavedQueries belong to the Dataset will be returned in List/Get Dataset response. The annotation_specs field will not be populated except for UI cases which will only use annotation_spec_count. In CreateDataset request, a SavedQuery is created together if this field is set, up to one SavedQuery can be set in CreateDatasetRequest. The SavedQuery should not contain any AnnotationSpec.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. Timestamp when this Dataset was last updated.</td>
</tr>
</tbody>
</table>
</TabItem>
</Tabs>

## Methods

The following methods are available for this resource:

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Accessible by</th>
    <th>Required Params</th>
    <th>Optional Params</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-datasets_id"><code>datasets_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-read_mask"><code>read_mask</code></a></td>
    <td>Gets a Dataset.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-read_mask"><code>read_mask</code></a></td>
    <td>Lists Datasets in a Location.</td>
</tr>
<tr>
    <td><a href="#datasets_get"><CopyableCode code="datasets_get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-datasets_id"><code>datasets_id</code></a></td>
    <td><a href="#parameter-read_mask"><code>read_mask</code></a></td>
    <td>Gets a Dataset.</td>
</tr>
<tr>
    <td><a href="#datasets_list"><CopyableCode code="datasets_list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-parent"><code>parent</code></a>, <a href="#parameter-read_mask"><code>read_mask</code></a></td>
    <td>Lists Datasets in a Location.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Creates a Dataset.</td>
</tr>
<tr>
    <td><a href="#datasets_create"><CopyableCode code="datasets_create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td></td>
    <td><a href="#parameter-parent"><code>parent</code></a></td>
    <td>Creates a Dataset.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-datasets_id"><code>datasets_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a Dataset.</td>
</tr>
<tr>
    <td><a href="#datasets_patch"><CopyableCode code="datasets_patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-datasets_id"><code>datasets_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a Dataset.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-locations_id"><code>locations_id</code></a>, <a href="#parameter-datasets_id"><code>datasets_id</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Deletes a Dataset.</td>
</tr>
<tr>
    <td><a href="#datasets_delete"><CopyableCode code="datasets_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-datasets_id"><code>datasets_id</code></a></td>
    <td></td>
    <td>Deletes a Dataset.</td>
</tr>
<tr>
    <td><a href="#export"><CopyableCode code="export" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-datasetsId"><code>datasetsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Exports data from a Dataset.</td>
</tr>
<tr>
    <td><a href="#import"><CopyableCode code="import" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-datasetsId"><code>datasetsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td></td>
    <td>Imports data into a Dataset.</td>
</tr>
<tr>
    <td><a href="#search_data_items"><CopyableCode code="search_data_items" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-locationsId"><code>locationsId</code></a>, <a href="#parameter-datasetsId"><code>datasetsId</code></a>, <a href="#parameter-projectsId"><code>projectsId</code></a></td>
    <td><a href="#parameter-annotationFilters"><code>annotationFilters</code></a>, <a href="#parameter-annotationsFilter"><code>annotationsFilter</code></a>, <a href="#parameter-annotationsLimit"><code>annotationsLimit</code></a>, <a href="#parameter-dataItemFilter"><code>dataItemFilter</code></a>, <a href="#parameter-dataLabelingJob"><code>dataLabelingJob</code></a>, <a href="#parameter-fieldMask"><code>fieldMask</code></a>, <a href="#parameter-orderBy"><code>orderBy</code></a>, <a href="#parameter-orderByAnnotation.orderBy"><code>orderByAnnotation.orderBy</code></a>, <a href="#parameter-orderByAnnotation.savedQuery"><code>orderByAnnotation.savedQuery</code></a>, <a href="#parameter-orderByDataItem"><code>orderByDataItem</code></a>, <a href="#parameter-pageSize"><code>pageSize</code></a>, <a href="#parameter-pageToken"><code>pageToken</code></a>, <a href="#parameter-savedQuery"><code>savedQuery</code></a></td>
    <td>Searches DataItems in a Dataset.</td>
</tr>
</tbody>
</table>

## Parameters

Parameters can be passed in the `WHERE` clause of a query. Check the [Methods](#methods) section to see which parameters are required or optional for each operation.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr id="parameter-datasetsId">
    <td><CopyableCode code="datasetsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-datasets_id">
    <td><CopyableCode code="datasets_id" /></td>
    <td><code>string</code></td>
    <td> (wire: datasetsId)</td>
</tr>
<tr id="parameter-locationsId">
    <td><CopyableCode code="locationsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-locations_id">
    <td><CopyableCode code="locations_id" /></td>
    <td><code>string</code></td>
    <td> (wire: locationsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectsId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-annotationFilters">
    <td><CopyableCode code="annotationFilters" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-annotationsFilter">
    <td><CopyableCode code="annotationsFilter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-annotationsLimit">
    <td><CopyableCode code="annotationsLimit" /></td>
    <td><code>integer (int32)</code></td>
    <td></td>
</tr>
<tr id="parameter-dataItemFilter">
    <td><CopyableCode code="dataItemFilter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-dataLabelingJob">
    <td><CopyableCode code="dataLabelingJob" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-fieldMask">
    <td><CopyableCode code="fieldMask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td></td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-orderBy">
    <td><CopyableCode code="orderBy" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-orderByAnnotation.orderBy">
    <td><CopyableCode code="orderByAnnotation.orderBy" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-orderByAnnotation.savedQuery">
    <td><CopyableCode code="orderByAnnotation.savedQuery" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-orderByDataItem">
    <td><CopyableCode code="orderByDataItem" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-order_by">
    <td><CopyableCode code="order_by" /></td>
    <td><code>string</code></td>
    <td> (wire: orderBy)</td>
</tr>
<tr id="parameter-pageSize">
    <td><CopyableCode code="pageSize" /></td>
    <td><code>integer (int32)</code></td>
    <td></td>
</tr>
<tr id="parameter-pageToken">
    <td><CopyableCode code="pageToken" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-page_size">
    <td><CopyableCode code="page_size" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: pageSize)</td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
<tr id="parameter-parent">
    <td><CopyableCode code="parent" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-read_mask">
    <td><CopyableCode code="read_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: readMask)</td>
</tr>
<tr id="parameter-savedQuery">
    <td><CopyableCode code="savedQuery" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' },
        { label: 'datasets_get', value: 'datasets_get' },
        { label: 'datasets_list', value: 'datasets_list' }
    ]}
>
<TabItem value="get">

Gets a Dataset.

```sql
SELECT
name,
createTime,
dataItemCount,
description,
displayName,
encryptionSpec,
etag,
labels,
metadata,
metadataArtifact,
metadataSchemaUri,
modelReference,
satisfiesPzi,
satisfiesPzs,
savedQueries,
updateTime
FROM google.aiplatform.datasets
WHERE locations_id = '{{ locations_id }}' -- required
AND datasets_id = '{{ datasets_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND read_mask = '{{ read_mask }}'
;
```
</TabItem>
<TabItem value="list">

Lists Datasets in a Location.

```sql
SELECT
name,
createTime,
dataItemCount,
description,
displayName,
encryptionSpec,
etag,
labels,
metadata,
metadataArtifact,
metadataSchemaUri,
modelReference,
satisfiesPzi,
satisfiesPzs,
savedQueries,
updateTime
FROM google.aiplatform.datasets
WHERE locations_id = '{{ locations_id }}' -- required
AND projectsId = '{{ projectsId }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND read_mask = '{{ read_mask }}'
;
```
</TabItem>
<TabItem value="datasets_get">

Gets a Dataset.

```sql
SELECT
name,
createTime,
dataItemCount,
description,
displayName,
encryptionSpec,
etag,
labels,
metadata,
metadataArtifact,
metadataSchemaUri,
modelReference,
satisfiesPzi,
satisfiesPzs,
savedQueries,
updateTime
FROM google.aiplatform.datasets
WHERE datasets_id = '{{ datasets_id }}' -- required
AND read_mask = '{{ read_mask }}'
;
```
</TabItem>
<TabItem value="datasets_list">

Lists Datasets in a Location.

```sql
SELECT
name,
createTime,
dataItemCount,
description,
displayName,
encryptionSpec,
etag,
labels,
metadata,
metadataArtifact,
metadataSchemaUri,
modelReference,
satisfiesPzi,
satisfiesPzs,
savedQueries,
updateTime
FROM google.aiplatform.datasets
WHERE filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND parent = '{{ parent }}'
AND read_mask = '{{ read_mask }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'datasets_create', value: 'datasets_create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Creates a Dataset.

```sql
INSERT INTO google.aiplatform.datasets (
data__description,
data__displayName,
data__encryptionSpec,
data__etag,
data__labels,
data__metadata,
data__metadataSchemaUri,
data__modelReference,
data__savedQueries,
locations_id,
projectsId
)
SELECT 
'{{ description }}',
'{{ displayName }}',
'{{ encryptionSpec }}',
'{{ etag }}',
'{{ labels }}',
'{{ metadata }}',
'{{ metadataSchemaUri }}',
'{{ modelReference }}',
'{{ savedQueries }}',
'{{ locations_id }}',
'{{ projectsId }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="datasets_create">

Creates a Dataset.

```sql
INSERT INTO google.aiplatform.datasets (
data__description,
data__displayName,
data__encryptionSpec,
data__etag,
data__labels,
data__metadata,
data__metadataSchemaUri,
data__modelReference,
data__savedQueries,
parent
)
SELECT 
'{{ description }}',
'{{ displayName }}',
'{{ encryptionSpec }}',
'{{ etag }}',
'{{ labels }}',
'{{ metadata }}',
'{{ metadataSchemaUri }}',
'{{ modelReference }}',
'{{ savedQueries }}',
'{{ parent }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: datasets
  props:
    - name: locations_id
      value: "{{ locations_id }}"
      description: Required parameter for the datasets resource.
    - name: projectsId
      value: "{{ projectsId }}"
      description: Required parameter for the datasets resource.
    - name: description
      value: "{{ description }}"
      description: |
        The description of the Dataset.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        Required. The user-defined name of the Dataset. The name can be up to 128 characters long and can consist of any UTF-8 characters.
    - name: encryptionSpec
      description: |
        Customer-managed encryption key spec for a Dataset. If set, this Dataset and all sub-resources of this Dataset will be secured by this key.
      value:
        kmsKeyName: "{{ kmsKeyName }}"
    - name: etag
      value: "{{ etag }}"
      description: |
        Used to perform consistent read-modify-write updates. If not set, a blind "overwrite" update happens.
    - name: labels
      value: "{{ labels }}"
      description: |
        The labels with user-defined metadata to organize your Datasets. Label keys and values can be no longer than 64 characters (Unicode codepoints), can only contain lowercase letters, numeric characters, underscores and dashes. International characters are allowed. No more than 64 user labels can be associated with one Dataset (System labels are excluded). See https://goo.gl/xmQnxf for more information and examples of labels. System reserved label keys are prefixed with "aiplatform.googleapis.com/" and are immutable. Following system labels exist for each Dataset: * "aiplatform.googleapis.com/dataset_metadata_schema": output only, its value is the metadata_schema's title.
    - name: metadata
      value: "{{ metadata }}"
      description: |
        Required. Additional information about the Dataset.
    - name: metadataSchemaUri
      value: "{{ metadataSchemaUri }}"
      description: |
        Required. Points to a YAML file stored on Google Cloud Storage describing additional information about the Dataset. The schema is defined as an OpenAPI 3.0.2 Schema Object. The schema files that can be used here are found in gs://google-cloud-aiplatform/schema/dataset/metadata/.
    - name: modelReference
      value: "{{ modelReference }}"
      description: |
        Optional. Reference to the public base model last used by the dataset. Only set for prompt datasets.
    - name: savedQueries
      description: |
        All SavedQueries belong to the Dataset will be returned in List/Get Dataset response. The annotation_specs field will not be populated except for UI cases which will only use annotation_spec_count. In CreateDataset request, a SavedQuery is created together if this field is set, up to one SavedQuery can be set in CreateDatasetRequest. The SavedQuery should not contain any AnnotationSpec.
      value:
        - annotationFilter: "{{ annotationFilter }}"
          annotationSpecCount: {{ annotationSpecCount }}
          createTime: "{{ createTime }}"
          displayName: "{{ displayName }}"
          etag: "{{ etag }}"
          metadata: "{{ metadata }}"
          name: "{{ name }}"
          problemType: "{{ problemType }}"
          supportAutomlTraining: {{ supportAutomlTraining }}
          updateTime: "{{ updateTime }}"
    - name: parent
      value: "{{ parent }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="patch"
    values={[
        { label: 'patch', value: 'patch' },
        { label: 'datasets_patch', value: 'datasets_patch' }
    ]}
>
<TabItem value="patch">

Updates a Dataset.

```sql
UPDATE google.aiplatform.datasets
SET 
data__description = '{{ description }}',
data__displayName = '{{ displayName }}',
data__encryptionSpec = '{{ encryptionSpec }}',
data__etag = '{{ etag }}',
data__labels = '{{ labels }}',
data__metadata = '{{ metadata }}',
data__metadataSchemaUri = '{{ metadataSchemaUri }}',
data__modelReference = '{{ modelReference }}',
data__savedQueries = '{{ savedQueries }}'
WHERE 
locations_id = '{{ locations_id }}' --required
AND datasets_id = '{{ datasets_id }}' --required
AND projectsId = '{{ projectsId }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
createTime,
dataItemCount,
description,
displayName,
encryptionSpec,
etag,
labels,
metadata,
metadataArtifact,
metadataSchemaUri,
modelReference,
satisfiesPzi,
satisfiesPzs,
savedQueries,
updateTime;
```
</TabItem>
<TabItem value="datasets_patch">

Updates a Dataset.

```sql
UPDATE google.aiplatform.datasets
SET 
data__description = '{{ description }}',
data__displayName = '{{ displayName }}',
data__encryptionSpec = '{{ encryptionSpec }}',
data__etag = '{{ etag }}',
data__labels = '{{ labels }}',
data__metadata = '{{ metadata }}',
data__metadataSchemaUri = '{{ metadataSchemaUri }}',
data__modelReference = '{{ modelReference }}',
data__savedQueries = '{{ savedQueries }}'
WHERE 
datasets_id = '{{ datasets_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
createTime,
dataItemCount,
description,
displayName,
encryptionSpec,
etag,
labels,
metadata,
metadataArtifact,
metadataSchemaUri,
modelReference,
satisfiesPzi,
satisfiesPzs,
savedQueries,
updateTime;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' },
        { label: 'datasets_delete', value: 'datasets_delete' }
    ]}
>
<TabItem value="delete">

Deletes a Dataset.

```sql
DELETE FROM google.aiplatform.datasets
WHERE locations_id = '{{ locations_id }}' --required
AND datasets_id = '{{ datasets_id }}' --required
AND projectsId = '{{ projectsId }}' --required
;
```
</TabItem>
<TabItem value="datasets_delete">

Deletes a Dataset.

```sql
DELETE FROM google.aiplatform.datasets
WHERE datasets_id = '{{ datasets_id }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="export"
    values={[
        { label: 'export', value: 'export' },
        { label: 'import', value: 'import' },
        { label: 'search_data_items', value: 'search_data_items' }
    ]}
>
<TabItem value="export">

Exports data from a Dataset.

```sql
EXEC google.aiplatform.datasets.export 
@locationsId='{{ locationsId }}' --required, 
@datasetsId='{{ datasetsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"exportConfig": "{{ exportConfig }}"
}'
;
```
</TabItem>
<TabItem value="import">

Imports data into a Dataset.

```sql
EXEC google.aiplatform.datasets.import 
@locationsId='{{ locationsId }}' --required, 
@datasetsId='{{ datasetsId }}' --required, 
@projectsId='{{ projectsId }}' --required 
@@json=
'{
"importConfigs": "{{ importConfigs }}"
}'
;
```
</TabItem>
<TabItem value="search_data_items">

Searches DataItems in a Dataset.

```sql
EXEC google.aiplatform.datasets.search_data_items 
@locationsId='{{ locationsId }}' --required, 
@datasetsId='{{ datasetsId }}' --required, 
@projectsId='{{ projectsId }}' --required, 
@annotationFilters='{{ annotationFilters }}', 
@annotationsFilter='{{ annotationsFilter }}', 
@annotationsLimit='{{ annotationsLimit }}', 
@dataItemFilter='{{ dataItemFilter }}', 
@dataLabelingJob='{{ dataLabelingJob }}', 
@fieldMask='{{ fieldMask }}', 
@orderBy='{{ orderBy }}', 
@orderByAnnotation.orderBy='{{ orderByAnnotation.orderBy }}', 
@orderByAnnotation.savedQuery='{{ orderByAnnotation.savedQuery }}', 
@orderByDataItem='{{ orderByDataItem }}', 
@pageSize='{{ pageSize }}', 
@pageToken='{{ pageToken }}', 
@savedQuery='{{ savedQuery }}'
;
```
</TabItem>
</Tabs>
